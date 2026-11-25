#!/usr/bin/env node
/**
 * Catálogo exacto de componentes de Bricks, leído del paquete instalado en node_modules.
 * Es la fuente de verdad de selectores, props, eventos y slots: la documentación de
 * zeroheight suele ir por detrás de la versión publicada.
 *
 *   node tools/bricks-catalog.mjs build            → escribe docs/bricks-catalog.md
 *   node tools/bricks-catalog.mjs show <tag...>    → detalle de uno o varios componentes
 *   node tools/bricks-catalog.mjs find <texto>     → componentes cuyo nombre contiene el texto
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const STENCIL = join(ROOT, 'node_modules/@bricks/stencil-library');
const NG = join(ROOT, 'node_modules/@bricks/ng-components');
const OUT_DIR = join(ROOT, 'docs');

const read = (path) => readFileSync(path, 'utf8');
const oneLine = (text) => text.replace(/\s+/g, ' ').trim();

/** Descripción y @default del comentario JSDoc que precede a un miembro. */
function leadingDoc(sf, member) {
  const raw = sf.text.slice(member.getFullStart(), member.getStart(sf));
  const block = raw.match(/\/\*\*([\s\S]*?)\*\//);
  if (!block) return { description: '', default: undefined };
  const description = [];
  let def;
  for (const line of block[1].split('\n')) {
    const text = line.replace(/^\s*\*?\s?/, '').trim();
    if (!text) continue;
    const match = text.match(/^@default\s+(.*)$/);
    if (match) def = match[1];
    else if (!text.startsWith('@')) description.push(text);
  }
  return { description: description.join(' '), default: def };
}

/** Props, eventos y etiquetas declarados en los tipos generados por Stencil. */
function parseStencilTypes() {
  const file = join(STENCIL, 'dist/types/components.d.ts');
  const sf = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true);
  const props = new Map();
  const events = new Map();
  const tags = new Map();
  const nameOf = (m) =>
    m.name && (ts.isStringLiteral(m.name) || ts.isIdentifier(m.name)) ? m.name.text : null;

  const visit = (node, namespace) => {
    if (ts.isModuleDeclaration(node)) {
      if (node.body) visit(node.body, node.name.text);
      return;
    }
    if (ts.isModuleBlock(node)) {
      node.statements.forEach((statement) => visit(statement, namespace));
      return;
    }
    if (!ts.isInterfaceDeclaration(node)) return;
    const name = node.name.text;

    if (name === 'HTMLElementTagNameMap') {
      for (const m of node.members) {
        const tag = nameOf(m);
        const type = m.type?.getText(sf).match(/^HTML(\w+)Element$/)?.[1];
        if (tag && type) tags.set(tag, type);
      }
    } else if (namespace === 'Components') {
      props.set(
        name,
        node.members.filter(ts.isPropertySignature).map((m) => ({
          name: nameOf(m),
          type: oneLine(m.type?.getText(sf) ?? 'unknown'),
          ...leadingDoc(sf, m),
        })),
      );
    } else if (namespace === 'LocalJSX' && name !== 'IntrinsicElements') {
      events.set(
        name,
        node.members
          .filter((m) => ts.isPropertySignature(m) && /^on[A-Z]/.test(nameOf(m) ?? ''))
          .map((m) => {
            const handler = nameOf(m);
            const type = oneLine(m.type?.getText(sf) ?? '');
            return {
              name: handler[2].toLowerCase() + handler.slice(3),
              detail: type.match(/CustomEvent<(.*)>\) => void$/)?.[1] ?? 'unknown',
              ...leadingDoc(sf, m),
            };
          }),
      );
    }
  };
  sf.statements.forEach((statement) => visit(statement, null));
  return { props, events, tags };
}

/** Enums, interfaces y alias exportados por la librería (p. ej. `Size`, `HeroImage`). */
function parseNamedTypes() {
  const types = new Map();
  const skip = /^(components|stencil-public-runtime)\.d\.ts$/;
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(path);
        continue;
      }
      if (!entry.name.endsWith('.d.ts') || skip.test(entry.name) || entry.name.includes('.stories.')) continue;
      const sf = ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest, true);
      for (const statement of sf.statements) {
        let definition;
        if (ts.isEnumDeclaration(statement)) {
          const members = statement.members.map(
            (m) => `${m.name.getText(sf)} = ${m.initializer?.getText(sf) ?? '?'}`,
          );
          definition = `enum { ${members.join(', ')} }`;
        } else if (ts.isInterfaceDeclaration(statement)) {
          definition = oneLine(`{ ${statement.members.map((m) => m.getText(sf)).join(' ')} }`);
        } else if (ts.isTypeAliasDeclaration(statement)) {
          definition = oneLine(statement.type.getText(sf));
        }
        if (!definition) continue;
        const name = statement.name.text;
        if (!types.has(name)) types.set(name, new Set());
        types.get(name).add(definition);
      }
    }
  };
  walk(join(STENCIL, 'dist/types'));
  return types;
}

/** Slots y encapsulación, leídos del código compilado de cada componente. */
function parseCollection() {
  const base = join(STENCIL, 'dist/collection');
  const manifest = JSON.parse(read(join(base, 'collection-manifest.json')));
  const info = new Map();
  for (const entry of manifest.entries) {
    const path = join(base, entry);
    if (!existsSync(path)) continue;
    const src = read(path);
    const tag = src.match(/static get is\(\) \{ return "([^"]+)"; \}/)?.[1];
    if (!tag) continue;
    const slots = new Set();
    if (/h\("slot", (?:null|\{ key: '[0-9a-f]+' \})\)/.test(src)) slots.add('default');
    for (const m of src.matchAll(/h\("slot", \{[^}]*?name: ["'`]([^"'`]+)["'`]/g)) slots.add(m[1]);
    info.set(tag, {
      shadow: /static get encapsulation\(\) \{ return "shadow"; \}/.test(src),
      slots: [...slots],
    });
  }
  return info;
}

/** Proxies de Angular: qué etiquetas se pueden usar con bindings tipados. */
function parseAngularProxies() {
  const text = read(join(NG, 'src/stencil-generated/components.d.ts'));
  const proxies = new Map();
  const declaration =
    /ɵɵComponentDeclaration<(\w+), "([^"]+)", never, (\{.*?\}), \{\}, never, \[[^\]]*\], (?:true|false), never>/g;
  for (const [, className, selector, inputs] of text.matchAll(declaration)) {
    proxies.set(selector, {
      className,
      inputs: [...inputs.matchAll(/"(\w+)": \{ "alias"/g)].map((m) => m[1]),
      outputs: [],
    });
  }
  const byClass = new Map([...proxies.values()].map((p) => [p.className, p]));
  const outputs = /export declare interface (\w+) extends Components\.\w+ \{\n([\s\S]*?)\n\}/g;
  for (const [, className, body] of text.matchAll(outputs)) {
    const proxy = byClass.get(className);
    if (proxy) proxy.outputs = [...body.matchAll(/^\s*(\w+): EventEmitter</gm)].map((m) => m[1]);
  }
  return proxies;
}

/** Directivas ControlValueAccessor: qué componentes aceptan ngModel / formControl. */
function parseValueAccessors() {
  const dir = join(NG, 'src/directives/control-value-accesor');
  const accessors = new Map();
  if (!existsSync(dir)) return accessors;
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.d.ts'))) {
    const match = read(join(dir, file)).match(/ɵɵDirectiveDeclaration<(\w+), "([^"]+)"/);
    if (!match) continue;
    for (const selector of match[2].split(',')) {
      accessors.set(selector.trim().replace(/[[:.].*$/, ''), match[1]);
    }
  }
  return accessors;
}

function buildCatalog() {
  const version = (pkg) => JSON.parse(read(join(pkg, 'package.json'))).version;
  const { props, events, tags } = parseStencilTypes();
  const collection = parseCollection();
  const proxies = parseAngularProxies();
  const accessors = parseValueAccessors();
  const namedTypes = parseNamedTypes();

  // Tipos con nombre usados por un componente, con hasta dos niveles de anidación.
  const collectTypes = (text, found, depth = 0) => {
    for (const [name] of text.matchAll(/\b[A-Z][A-Za-z0-9]+\b/g)) {
      if (name === 'BricksBrands' || found.has(name) || !namedTypes.has(name)) continue;
      const definitions = [...namedTypes.get(name)];
      found.set(name, definitions);
      if (depth < 2) definitions.forEach((definition) => collectTypes(definition, found, depth + 1));
    }
    return found;
  };

  const components = [...tags.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([tag, iface]) => {
      const proxy = proxies.get(tag);
      const declared = events.get(iface) ?? [];
      const typeTexts = [...(props.get(iface) ?? []).map((p) => p.type), ...declared.map((e) => e.detail)];
      return {
        tag,
        types: Object.fromEntries(collectTypes(typeTexts.join(' '), new Map())),
        angularProxy: proxy?.className ?? null,
        shadow: collection.get(tag)?.shadow ?? null,
        slots: collection.get(tag)?.slots ?? [],
        formsAccessor: accessors.get(tag) ?? null,
        props: (props.get(iface) ?? []).map((p) => ({
          ...p,
          // Sin input en el proxy no se puede enlazar con [prop] desde Angular.
          angularInput: proxy ? proxy.inputs.includes(p.name) : false,
        })),
        events: declared.map((e) => ({
          ...e,
          angularOutput: proxy ? proxy.outputs.includes(e.name) : false,
        })),
      };
    });

  return {
    packages: {
      '@bricks/ng-components': version(NG),
      '@bricks/stencil-library': version(STENCIL),
    },
    brands: [...(namedTypes.get('BricksBrands') ?? [])].join(' | '),
    components,
  };
}

const cell = (text) => String(text ?? '').replace(/\|/g, '\\|');
const defaultOf = (prop) =>
  prop.name === 'theme' ? 'tema activo (`bricks-theme`)' : prop.default ? `\`${cell(prop.default)}\`` : '—';

function componentMarkdown(c, heading = '###') {
  const lines = [`${heading} ${c.tag}`, ''];
  lines.push(
    `- Angular: ${c.angularProxy ? `proxy \`${c.angularProxy}\` (importa \`NgComponentsLibraryModule\`)` : '**sin proxy**: no admite bindings tipados'}`,
    `- Shadow DOM: ${c.shadow === null ? 'desconocido' : c.shadow ? 'sí' : 'no'}`,
    `- Slots: ${c.slots.length ? c.slots.map((s) => `\`${s}\``).join(', ') : 'ninguno (no proyecta contenido)'}`,
    `- Formularios: ${c.formsAccessor ? `sí, \`${c.formsAccessor}\` (ngModel / formControl)` : 'no'}`,
    `- Eventos: ${
      c.events.length
        ? c.events
            .map((e) => `\`(${e.name})\` → \`${e.detail}\`${e.angularOutput ? '' : ' (sin output en el proxy)'}`)
            .join('; ')
        : 'ninguno'
    }`,
    '',
  );
  if (c.props.length) {
    lines.push('| Prop | Tipo | Por defecto | Descripción |', '| --- | --- | --- | --- |');
    for (const p of c.props) {
      const note = p.angularInput ? '' : ' *(sin input en el proxy)*';
      lines.push(`| \`${p.name}\` | \`${cell(p.type)}\` | ${defaultOf(p)} | ${cell(p.description)}${note} |`);
    }
  } else {
    lines.push('Sin props.');
  }
  const types = Object.entries(c.types);
  if (types.length) {
    lines.push('', 'Tipos:', '');
    for (const [name, definitions] of types) {
      lines.push(`- \`${name}\` = \`${definitions.join('` **o** `')}\``);
    }
  }
  return lines.join('\n');
}

function catalogMarkdown(catalog) {
  const versions = Object.entries(catalog.packages).map(([name, v]) => `\`${name}@${v}\``).join(' y ');
  const index = catalog.components.map(
    (c) =>
      `| \`${c.tag}\` | ${c.props.length} | ${c.events.length} | ${c.slots.join(', ') || '—'} | ${c.formsAccessor ? 'sí' : '—'} |`,
  );
  return [
    '# Catálogo de componentes Bricks',
    '',
    `Generado con \`npm run bricks:catalog\` a partir de ${versions}. **No editar a mano.**`,
    '',
    'Es la fuente de verdad de selectores, props, eventos y slots. Para consultar solo lo necesario:',
    '',
    '- `node tools/bricks-catalog.mjs show bds-hero bds-card`',
    '- `node tools/bricks-catalog.mjs find input`',
    '',
    `Todos los componentes aceptan \`theme\` (\`BricksBrands\` = \`${catalog.brands}\`); si se omite usan el tema activo.`,
    '',
    `## Índice (${catalog.components.length} componentes)`,
    '',
    '| Componente | Props | Eventos | Slots | Formularios |',
    '| --- | --- | --- | --- | --- |',
    ...index,
    '',
    '## Componentes',
    '',
    catalog.components.map((c) => componentMarkdown(c)).join('\n\n'),
    '',
  ].join('\n');
}

const [command = 'build', ...args] = process.argv.slice(2);
const catalog = buildCatalog();

if (command === 'build') {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, 'bricks-catalog.md'), catalogMarkdown(catalog));
  const withoutProxy = catalog.components.filter((c) => !c.angularProxy).map((c) => c.tag);
  console.log(`Catálogo: ${catalog.components.length} componentes → docs/bricks-catalog.md`);
  console.log(`Paquetes: ${Object.entries(catalog.packages).map(([n, v]) => `${n}@${v}`).join(', ')}`);
  if (withoutProxy.length) console.log(`Sin proxy de Angular: ${withoutProxy.join(', ')}`);
} else if (command === 'show') {
  if (!args.length) {
    console.error('Uso: node tools/bricks-catalog.mjs show <tag...>');
    process.exit(1);
  }
  for (const tag of args) {
    const component = catalog.components.find((c) => c.tag === tag);
    console.log(component ? componentMarkdown(component, '##') : `## ${tag}\n\nNO EXISTE en el paquete instalado.`);
    console.log('');
  }
} else if (command === 'find') {
  const term = (args[0] ?? '').toLowerCase();
  const found = catalog.components.filter((c) => c.tag.includes(term));
  console.log(found.length ? found.map((c) => c.tag).join('\n') : `Ningún componente contiene "${term}".`);
} else {
  console.error(`Comando desconocido: ${command}. Usa build, show o find.`);
  process.exit(1);
}
