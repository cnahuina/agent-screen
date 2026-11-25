#!/usr/bin/env node
/**
 * Consumo de Claude en /generate-screen: llamadas, tokens, modelo y minutos de cada agente y del
 * orquestador, leídos de los transcripts (.jsonl) de Claude Code.
 *
 *   node tools/consumo-claude.mjs hook
 *       Lo llama el hook SubagentStop (.claude/settings.json). Lee el evento por stdin y añade una
 *       línea a docs/consumo/registro.jsonl. Nunca falla: si algo no cuadra, no registra nada.
 *
 *   node tools/consumo-claude.mjs resumen [--desde <ISO>] [--hasta <ISO>]
 *       Tabla del consumo de los agentes registrados en esa ventana más el del orquestador (su
 *       transcript en la misma ventana) y el bloque `tokens:` listo para fabrica.data.ts.
 *
 * Cada llamada al modelo se cuenta una vez (el transcript repite el uso en cada bloque del mensaje).
 * Entrada nueva = input_tokens + cache_creation_input_tokens; reutilizado = cache_read_input_tokens.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LOG = join(ROOT, 'docs', 'consumo', 'registro.jsonl');

/** Suma el uso de un transcript, opcionalmente solo dentro de [desde, hasta). */
export function measure(path, { desde = '', hasta = '￿', sidechain = null } = {}) {
  const calls = new Map();
  let tools = 0;
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    let d;
    try {
      d = JSON.parse(line);
    } catch {
      continue;
    }
    if (d.type !== 'assistant' || !d.message?.usage || d.message.model === '<synthetic>') continue;
    if (sidechain !== null && Boolean(d.isSidechain) !== sidechain) continue;
    const ts = d.timestamp ?? '';
    if (ts < desde || ts >= hasta) continue;
    const id = d.message.id ?? d.uuid;
    tools += (d.message.content ?? []).filter((c) => c.type === 'tool_use').length;
    calls.set(id, { ts, model: d.message.model, u: d.message.usage });
  }
  const r = { calls: calls.size, tools, fresh: 0, cached: 0, output: 0, models: {}, start: null, end: null };
  for (const { ts, model, u } of calls.values()) {
    r.fresh += (u.input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);
    r.cached += u.cache_read_input_tokens ?? 0;
    r.output += u.output_tokens ?? 0;
    r.models[model] = (r.models[model] ?? 0) + 1;
    if (!r.start || ts < r.start) r.start = ts;
    if (!r.end || ts > r.end) r.end = ts;
  }
  r.minutes = r.start ? Math.round(((Date.parse(r.end) - Date.parse(r.start)) / 60000) * 10) / 10 : 0;
  return r;
}

function hook() {
  let event;
  try {
    event = JSON.parse(readFileSync(0, 'utf8'));
  } catch {
    return;
  }
  const path =
    event.agent_transcript_path ??
    (event.transcript_path && event.agent_id
      ? join(event.transcript_path.replace(/\.jsonl$/, ''), 'subagents', `agent-${event.agent_id}.jsonl`)
      : null);
  if (!path || !existsSync(path)) return;
  const m = measure(path);
  if (m.calls === 0) return;
  mkdirSync(dirname(LOG), { recursive: true });
  appendFileSync(
    LOG,
    JSON.stringify({
      agent: event.agent_type ?? 'desconocido',
      agentId: event.agent_id ?? null,
      session: event.session_id ?? null,
      sessionTranscript: event.transcript_path ?? null,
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
  if (!existsSync(LOG)) {
    console.log('Sin registros todavía: docs/consumo/registro.jsonl no existe.');
    return;
  }
  const rows = readFileSync(LOG, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l))
    .filter((r) => r.start >= desde && r.start < hasta);

  // El orquestador: el transcript principal de esas sesiones, en la misma ventana, sin los agentes.
  const sessions = [...new Set(rows.map((r) => r.sessionTranscript).filter(Boolean))];
  for (const path of sessions) {
    if (!existsSync(path)) continue;
    const m = measure(path, { desde, hasta, sidechain: false });
    if (m.calls) rows.push({ agent: 'orquestador', ...m });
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
      `| ${r.agent} | ${model} | ${r.calls} | ${r.tools} | ${r.minutes} | ${fmt(r.fresh)} | ${fmt(r.cached)} | ${fmt(r.output)} | ${fmt(r.fresh + r.cached + r.output)} |`,
    );
  }
  console.log(
    `| **Total** | | **${total.calls}** | | | **${fmt(total.fresh)}** | **${fmt(total.cached)}** | **${fmt(total.output)}** | **${fmt(total.fresh + total.cached + total.output)}** |`,
  );
  console.log('\nPara fabrica.data.ts:\n\ntokens: [');
  for (const r of rows) {
    console.log(`  { who: '${r.agent}', calls: ${r.calls}, fresh: ${r.fresh}, cached: ${r.cached}, output: ${r.output} },`);
  }
  console.log('],');
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'hook') {
  try {
    hook();
  } catch {
    /* un fallo del registro no debe parar al agente */
  }
} else if (cmd === 'resumen') {
  resumen(rest);
} else {
  console.log('Uso: node tools/consumo-claude.mjs hook | resumen [--desde <ISO>] [--hasta <ISO>]');
}
