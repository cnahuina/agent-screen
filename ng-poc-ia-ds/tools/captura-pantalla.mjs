#!/usr/bin/env node
/**
 * Captura y comprobaciones de una página en Chrome headless, sin dependencias: habla con Chrome
 * DevTools Protocol por WebSocket. La usa screen-reviewer en Antigravity, que no tiene el panel de
 * vista previa de Claude Code; sirve igual desde cualquier agente o a mano.
 *
 *   node tools/captura-pantalla.mjs <url> [--ancho 1440] [--alto 900] [--salida <png>]
 *                                   [--ventana] [--tabs <n>] [--espera <ms>]
 *
 * Guarda la captura (la página completa; con --ventana, solo lo visible) y escribe por stdout un
 * JSON con: desborde horizontal, encabezados, imágenes sin alt, errores y avisos de consola,
 * excepciones, peticiones fallidas y, con --tabs, el elemento enfocado tras cada pulsación de Tab.
 * Recorre también el shadow DOM de los componentes de Bricks.
 *
 * Por defecto la captura va a .capturas/<ruta>-<ancho>.png (fuera de Git). Chrome se busca en
 * $CHROME_BIN y en las rutas de instalación habituales.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function parseArgs(argv) {
  const opts = { url: null, ancho: 1440, alto: 900, espera: 2000, tabs: 0, ventana: false, salida: null };
  const numeric = new Set(['ancho', 'alto', 'espera', 'tabs']);
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--ventana') opts.ventana = true;
    else if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const value = argv[++i];
      if (!(key in opts) || value === undefined) throw new Error(`Opción desconocida o sin valor: ${arg}`);
      opts[key] = numeric.has(key) ? Number(value) : value;
      if (numeric.has(key) && !Number.isFinite(opts[key])) throw new Error(`${arg} espera un número.`);
    } else opts.url = arg;
  }
  if (!opts.url || !/^https?:\/\//.test(opts.url)) {
    throw new Error(
      'Uso: node tools/captura-pantalla.mjs <url> [--ancho 1440] [--alto 900] [--salida <png>] [--ventana] [--tabs <n>] [--espera <ms>]',
    );
  }
  if (!opts.salida) {
    const route = new URL(opts.url).pathname.replace(/^\/+|\/+$/g, '').replace(/[^\w-]+/g, '_') || 'inicio';
    opts.salida = join(ROOT, '.capturas', `${route}-${opts.ancho}.png`);
  }
  opts.salida = resolve(opts.salida);
  return opts;
}

function chromePath() {
  const env = process.env;
  const candidates = [
    env.CHROME_BIN,
    env.PROGRAMFILES && join(env.PROGRAMFILES, 'Google/Chrome/Application/chrome.exe'),
    env['PROGRAMFILES(X86)'] && join(env['PROGRAMFILES(X86)'], 'Google/Chrome/Application/chrome.exe'),
    env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((path) => existsSync(path));
  if (!found) throw new Error('No encuentro Chrome: define CHROME_BIN con la ruta del ejecutable.');
  return found;
}

/** Arranca Chrome headless y devuelve el proceso y la URL WebSocket de DevTools. */
function launchChrome(profile) {
  const proc = spawn(
    chromePath(),
    [
      '--headless=new',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--hide-scrollbars',
      '--mute-audio',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );
  return new Promise((done, fail) => {
    let log = '';
    proc.stderr.on('data', (chunk) => {
      if (log === null) return; // ya conectado: solo se vacía la tubería
      log += chunk;
      const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) {
        log = null;
        done({ proc, wsUrl: match[1] });
      }
    });
    proc.on('error', fail);
    proc.on('exit', (code) => fail(new Error(`Chrome terminó (${code}) antes de abrir DevTools.`)));
  });
}

/** Cliente mínimo de Chrome DevTools Protocol con sesiones planas (flatten). */
class Cdp {
  constructor(wsUrl) {
    this.seq = 0;
    this.pending = new Map();
    this.listeners = new Set();
    this.ws = new WebSocket(wsUrl);
    this.ready = new Promise((done, fail) => {
      this.ws.onopen = () => done();
      this.ws.onerror = () => fail(new Error('No se pudo conectar con Chrome DevTools.'));
    });
    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      const call = msg.id && this.pending.get(msg.id);
      if (call) {
        this.pending.delete(msg.id);
        if (msg.error) call.fail(new Error(`${call.method}: ${msg.error.message}`));
        else call.done(msg.result);
      } else for (const listener of this.listeners) listener(msg);
    };
  }

  send(method, params = {}, sessionId) {
    const id = ++this.seq;
    this.ws.send(JSON.stringify({ id, method, params, ...(sessionId && { sessionId }) }));
    return new Promise((done, fail) => this.pending.set(id, { done, fail, method }));
  }

  once(method, sessionId, timeoutMs) {
    return new Promise((done, fail) => {
      const timer = setTimeout(() => {
        this.listeners.delete(listener);
        fail(new Error(`Sin ${method} en ${timeoutMs / 1000} s.`));
      }, timeoutMs);
      timer.unref();
      const listener = (msg) => {
        if (msg.method !== method || msg.sessionId !== sessionId) return;
        clearTimeout(timer);
        this.listeners.delete(listener);
        done(msg.params);
      };
      this.listeners.add(listener);
    });
  }
}

/** Se evalúa en la página: métricas de desborde, encabezados e imágenes, atravesando shadow DOM. */
const INSPECT = `(() => {
  const all = [];
  const walk = (root) => {
    for (const el of root.querySelectorAll('*')) {
      all.push(el);
      if (el.shadowRoot) walk(el.shadowRoot);
    }
  };
  walk(document);
  const doc = document.documentElement;
  const vw = doc.clientWidth;
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const describe = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
    (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '');
  // Lo que sobresale dentro de un contenedor con scroll u overflow oculto no desborda la página.
  const parentOf = (el) => el.parentElement || (el.getRootNode() instanceof ShadowRoot ? el.getRootNode().host : null);
  const clipped = (el) => {
    for (let a = parentOf(el); a && a !== document.body && a !== doc; a = parentOf(a)) {
      if (getComputedStyle(a).overflowX !== 'visible') return true;
    }
    return false;
  };
  const outside = all
    .filter((el) => visible(el) && el.getBoundingClientRect().right > vw + 1 && !clipped(el))
    .map(describe);
  return {
    titulo: document.title,
    anchoVentana: vw,
    anchoDocumento: doc.scrollWidth,
    altoDocumento: doc.scrollHeight,
    desbordeHorizontal: doc.scrollWidth > vw,
    elementosFueraDelAncho: [...new Set(outside)].slice(0, 15),
    encabezados: all
      .filter((el) => /^H[1-6]$/.test(el.tagName) && visible(el))
      .map((h) => h.tagName.toLowerCase() + ' · ' + h.textContent.trim().replace(/\\s+/g, ' ').slice(0, 80)),
    imagenesSinAlt: all
      .filter((el) => el.tagName === 'IMG' && !el.hasAttribute('alt'))
      .map((img) => { const src = img.getAttribute('src') || ''; return src.length > 100 ? src.slice(0, 100) + '…' : src; }),
  };
})()`;

/** Se evalúa en la página: el elemento enfocado de verdad, bajando por los shadow roots. */
const ACTIVE = `(() => {
  let el = document.activeElement;
  while (el && el.shadowRoot && el.shadowRoot.activeElement) el = el.shadowRoot.activeElement;
  if (!el || el === document.body) return '(body)';
  const path = [el.tagName.toLowerCase()];
  for (let node = el; node.getRootNode() instanceof ShadowRoot; node = node.getRootNode().host) {
    path.unshift(node.getRootNode().host.tagName.toLowerCase());
  }
  const name = el.getAttribute('aria-label') || el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 60) ||
    el.getAttribute('title') || el.getAttribute('placeholder') || '';
  return path.join(' > ') + (name ? ' · ' + name : '');
})()`;

async function evaluate(cdp, session, expression) {
  const { result, exceptionDetails } = await cdp.send(
    'Runtime.evaluate',
    { expression, returnByValue: true, awaitPromise: true },
    session,
  );
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
  return result.value;
}

async function pressTab(cdp, session) {
  const key = { key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 };
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', ...key }, session);
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', ...key }, session);
  await sleep(100);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const profile = mkdtempSync(join(tmpdir(), 'captura-pantalla-'));
  const { proc, wsUrl } = await launchChrome(profile);
  const watchdog = setTimeout(() => {
    console.error('Tiempo agotado: la página no terminó en 90 s.');
    proc.kill();
    process.exit(1);
  }, 90_000 + opts.espera);
  const cdp = new Cdp(wsUrl);

  try {
    await cdp.ready;
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId: s } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });

    const consola = [];
    const excepciones = [];
    const red = [];
    const requests = new Map();
    cdp.listeners.add(({ method, params: p, sessionId }) => {
      if (sessionId !== s) return;
      if (method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'assert'].includes(p.type)) {
        consola.push({ tipo: p.type, texto: p.args.map((a) => a.value ?? a.description ?? '').join(' ') });
      } else if (method === 'Runtime.exceptionThrown') {
        excepciones.push(p.exceptionDetails.exception?.description ?? p.exceptionDetails.text);
      } else if (method === 'Log.entryAdded' && ['error', 'warning'].includes(p.entry.level)) {
        consola.push({ tipo: p.entry.level, origen: p.entry.source, texto: p.entry.text + (p.entry.url ? ` (${p.entry.url})` : '') });
      } else if (method === 'Network.requestWillBeSent') {
        requests.set(p.requestId, p.request.url);
      } else if (method === 'Network.responseReceived' && p.response.status >= 400) {
        red.push({ url: p.response.url, estado: p.response.status });
      } else if (method === 'Network.loadingFailed' && !p.canceled) {
        red.push({ url: requests.get(p.requestId) ?? '', error: p.errorText });
      }
    });

    for (const domain of ['Page', 'Runtime', 'Log', 'Network']) await cdp.send(`${domain}.enable`, {}, s);
    await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: true }, s);
    await cdp.send(
      'Emulation.setDeviceMetricsOverride',
      { width: opts.ancho, height: opts.alto, deviceScaleFactor: 1, mobile: false },
      s,
    );

    const loaded = cdp.once('Page.loadEventFired', s, 30_000);
    loaded.catch(() => {}); // si la navegación falla, el error que se informa es el suyo
    const nav = await cdp.send('Page.navigate', { url: opts.url }, s);
    if (nav.errorText) throw new Error(`No se pudo abrir ${opts.url}: ${nav.errorText}`);
    await loaded;
    await sleep(opts.espera); // hidratación de Stencil y render de Angular

    const info = await evaluate(cdp, s, INSPECT);

    const { cssContentSize } = await cdp.send('Page.getLayoutMetrics', {}, s);
    const height = opts.ventana ? opts.alto : Math.max(opts.alto, Math.ceil(cssContentSize.height));
    const { data } = await cdp.send(
      'Page.captureScreenshot',
      { format: 'png', captureBeyondViewport: !opts.ventana, clip: { x: 0, y: 0, width: opts.ancho, height, scale: 1 } },
      s,
    );
    mkdirSync(dirname(opts.salida), { recursive: true });
    writeFileSync(opts.salida, Buffer.from(data, 'base64'));

    const foco = [];
    for (let i = 0; i < opts.tabs; i++) {
      await pressTab(cdp, s);
      foco.push(await evaluate(cdp, s, ACTIVE));
    }

    const report = { url: opts.url, ancho: opts.ancho, alto: height, captura: opts.salida, ...info, consola, excepciones, red };
    if (opts.tabs) report.foco = foco;
    console.log(JSON.stringify(report, null, 2));
  } finally {
    clearTimeout(watchdog);
    // Chrome puede cerrarse sin llegar a responder: no se espera más de un segundo.
    await Promise.race([cdp.send('Browser.close').catch(() => {}), sleep(1000)]);
    cdp.ws.close();
    proc.kill();
    await sleep(300);
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {
      /* Windows puede retener el perfil unos instantes: queda en la carpeta temporal */
    }
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
