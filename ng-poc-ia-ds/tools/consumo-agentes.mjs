#!/usr/bin/env node
/**
 * Consumo de Antigravity en /generate-screen: llamadas, herramientas, tokens, modelo y minutos de
 * cada agente y del orquestador, leídos de los transcripts de Antigravity
 * (~/.gemini/<app>/brain/<conversationId>/.system_generated/logs/transcript.jsonl, donde <app> es
 * antigravity, antigravity-ide o antigravity-cli).
 *
 *   node tools/consumo-agentes.mjs hook
 *       Lo llama el hook Stop de .agents/hooks.json cada vez que termina el bucle de un agente. Lee el
 *       evento por stdin, añade una línea a docs/consumo/registro.jsonl si la conversación es del
 *       flujo y responde {"decision":"stop"}: el hook Stop tiene que devolver JSON y cualquier
 *       decisión que no sea "continue" deja terminar al agente. Nunca bloquea ni falla.
 *
 *   node tools/consumo-agentes.mjs resumen [--desde <ISO UTC>] [--hasta <ISO UTC>]
 *       Tabla del consumo en esa ventana y bloque `tokens:` listo para fabrica.data.ts. Junta lo que
 *       registró el hook con los transcripts de Antigravity modificados desde --desde, así que
 *       también cuenta a los subagentes aunque Antigravity no ejecute el hook en sus bucles.
 *
 * Quién es quién: un subagente se reconoce porque su prompt empieza con «[agent: <nombre>]» (lo
 * escribe la skill generate-screen); el orquestador, porque lanza subagentes con ese prefijo.
 * Lo demás (otras conversaciones del mismo proyecto) no se cuenta.
 *
 * Formato del transcript (comprobado en Antigravity 2.0, noviembre de 2026; una línea por paso):
 * las llamadas al modelo son los pasos con type "PLANNER_RESPONSE", que traen model, input_tokens
 * (entrada sin caché), cache_read_tokens, output_tokens, created_at y tool_calls[]; el mensaje que
 * recibe el agente es el paso "USER_INPUT" (content).
 */
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LOG = process.env.CONSUMO_REGISTRO ?? join(ROOT, 'docs', 'consumo', 'registro.jsonl');
const APPS = ['antigravity', 'antigravity-ide', 'antigravity-cli'];
const AGENT = /\[agent:\s*([\w-]+)\]/i;
const ORCHESTRATOR = 'orquestador';

/** Pasos del transcript; las líneas que no son JSON se ignoran. */
export function readSteps(path) {
  const steps = [];
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    try {
      steps.push(JSON.parse(line));
    } catch {
      /* línea cortada mientras Antigravity escribe */
    }
  }
  return steps;
}

/** El conversationId es el nombre de la carpeta de brain/ que contiene el transcript. */
const conversationOf = (path) => basename(resolve(path, '..', '..', '..'));

/** Nombre del agente, «orquestador» o null si la conversación no es del flujo. */
export function classify(steps) {
  const input = steps.find((s) => s.type === 'USER_INPUT');
  const own = AGENT.exec(typeof input?.content === 'string' ? input.content : '');
  if (own) return own[1];
  const launches = steps.some((s) =>
    (s.tool_calls ?? []).some((t) => /subagent|send_message/i.test(t.name) && AGENT.test(JSON.stringify(t.args ?? {}))),
  );
  return launches ? ORCHESTRATOR : null;
}

/** Suma el uso de las llamadas al modelo, opcionalmente solo dentro de [desde, hasta) en UTC. */
export function measure(steps, { desde = '', hasta = '￿' } = {}) {
  const from = desde.slice(0, 19);
  const to = hasta.slice(0, 19);
  const calls = new Map();
  steps.forEach((s, i) => {
    if (s.type !== 'PLANNER_RESPONSE') return;
    const ts = (s.created_at ?? '').slice(0, 19);
    if (ts < from || ts >= to) return;
    calls.set(s.step_index ?? `#${i}`, s);
  });
  const r = { calls: calls.size, tools: 0, fresh: 0, cached: 0, output: 0, models: {}, start: null, end: null };
  for (const s of calls.values()) {
    r.tools += (s.tool_calls ?? []).length;
    r.fresh += s.input_tokens ?? 0;
    r.cached += s.cache_read_tokens ?? 0;
    r.output += s.output_tokens ?? 0;
    const model = s.model ?? 'desconocido';
    r.models[model] = (r.models[model] ?? 0) + 1;
    if (!r.start || s.created_at < r.start) r.start = s.created_at;
    if (!r.end || s.created_at > r.end) r.end = s.created_at;
  }
  r.minutes = r.start ? Math.round(((Date.parse(r.end) - Date.parse(r.start)) / 60000) * 10) / 10 : 0;
  return r;
}

/** Transcripts de Antigravity (App, IDE y CLI) modificados desde `desde`. */
function discover(desde) {
  const since = desde ? Date.parse(`${desde.slice(0, 19)}Z`) : 0;
  const found = [];
  for (const app of APPS) {
    const brain = join(homedir(), '.gemini', app, 'brain');
    if (!existsSync(brain)) continue;
    for (const id of readdirSync(brain)) {
      const path = join(brain, id, '.system_generated', 'logs', 'transcript.jsonl');
      try {
        if (statSync(path).mtimeMs >= since) found.push(path);
      } catch {
        /* conversación sin transcript */
      }
    }
  }
  return found;
}

function hook() {
  let event;
  try {
    event = JSON.parse(readFileSync(0, 'utf8'));
  } catch {
    return;
  }
  const path = event.transcriptPath;
  if (!path || !existsSync(path)) return;
  const steps = readSteps(path);
  const agent = classify(steps) ?? AGENT.exec(event.lastUserInput ?? '')?.[1];
  if (!agent) return;
  const m = measure(steps);
  if (m.calls === 0) return;
  mkdirSync(dirname(LOG), { recursive: true });
  appendFileSync(
    LOG,
    JSON.stringify({
      agent,
      conversationId: event.conversationId ?? conversationOf(path),
      transcriptPath: path,
      recordedAt: new Date().toISOString(),
      terminationReason: event.terminationReason ?? null,
      ...m,
    }) + '\n',
  );
}

const fmt = (n) => n.toLocaleString('es-PE');

function resumen(args) {
  const opt = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const desde = opt('--desde') ?? '';
  const hasta = opt('--hasta') ?? '￿';

  // Conversaciones del flujo: las que registró el hook (la última línea de cada una manda)…
  const conversations = new Map();
  if (existsSync(LOG)) {
    for (const line of readFileSync(LOG, 'utf8').split('\n')) {
      if (!line.trim()) continue;
      try {
        const row = JSON.parse(line);
        if (row.conversationId) conversations.set(row.conversationId, { agent: row.agent, path: row.transcriptPath, row });
      } catch {
        /* línea de otra versión del registro */
      }
    }
  }
  // …más las que se encuentran en los transcripts, por si el hook no corrió (p. ej. en subagentes).
  for (const path of discover(desde)) {
    const id = conversationOf(path);
    const known = conversations.get(id);
    if (known?.path && existsSync(known.path)) continue;
    const agent = classify(readSteps(path));
    if (agent) conversations.set(id, { agent, path, row: known?.row });
  }

  const rows = [];
  for (const [id, c] of conversations) {
    if (c.path && existsSync(c.path)) {
      const m = measure(readSteps(c.path), { desde, hasta });
      if (m.calls) rows.push({ who: c.agent, id, ...m });
    } else if (c.row?.start && c.row.start.slice(0, 19) >= desde.slice(0, 19) && c.row.start.slice(0, 19) < hasta.slice(0, 19)) {
      rows.push({ who: c.agent, id, ...c.row });
    }
  }
  if (!rows.length) {
    console.log(
      'Sin consumo del flujo en esa ventana. Comprueba --desde (UTC) y que el prompt de cada subagente empiece con «[agent: <nombre>]».',
    );
    return;
  }
  // Agentes por orden de inicio y el orquestador al final; las rondas repetidas se numeran.
  rows.sort((a, b) => (a.who === ORCHESTRATOR) - (b.who === ORCHESTRATOR) || a.start.localeCompare(b.start));
  const seen = {};
  for (const r of rows) {
    seen[r.who] = (seen[r.who] ?? 0) + 1;
    if (seen[r.who] > 1) r.who = `${r.who} (${seen[r.who]})`;
  }

  const total = rows.reduce(
    (t, r) => ({ calls: t.calls + r.calls, fresh: t.fresh + r.fresh, cached: t.cached + r.cached, output: t.output + r.output }),
    { calls: 0, fresh: 0, cached: 0, output: 0 },
  );
  console.log('| Quién | Modelo | Llamadas | Herramientas | Min | Entrada nueva | Reutilizado | Generados | Total |');
  console.log('| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const r of rows) {
    const model = Object.keys(r.models).join(', ');
    console.log(
      `| ${r.who} | ${model} | ${r.calls} | ${r.tools} | ${r.minutes} | ${fmt(r.fresh)} | ${fmt(r.cached)} | ${fmt(r.output)} | ${fmt(r.fresh + r.cached + r.output)} |`,
    );
  }
  console.log(
    `| **Total** | | **${total.calls}** | | | **${fmt(total.fresh)}** | **${fmt(total.cached)}** | **${fmt(total.output)}** | **${fmt(total.fresh + total.cached + total.output)}** |`,
  );
  console.log('\nPara fabrica.data.ts:\n\ntokens: [');
  for (const r of rows) {
    console.log(`  { who: '${r.who}', calls: ${r.calls}, fresh: ${r.fresh}, cached: ${r.cached}, output: ${r.output} },`);
  }
  console.log('],');
}

const [cmd, ...rest] = process.argv.slice(2);
const isCli = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (!isCli) {
  /* importado como módulo: solo se exportan las funciones */
} else if (cmd === 'hook') {
  try {
    hook();
  } catch {
    /* un fallo del registro no debe parar al agente */
  }
  process.stdout.write(JSON.stringify({ decision: 'stop' }) + '\n');
} else if (cmd === 'resumen') {
  resumen(rest);
} else {
  console.log('Uso: node tools/consumo-agentes.mjs hook | resumen [--desde <ISO UTC>] [--hasta <ISO UTC>]');
}
