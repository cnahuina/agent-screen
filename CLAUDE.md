# POC: pantallas con Bricks Design System e IA

App Angular 19 en `ng-poc-ia-ds/`, construida con Bricks (`@bricks/ng-components` y los tokens de
`@bricks/style-dictionary`, marca Pacasmayo). Las pantallas se generan desde Figma con la skill
`/generate-screen <url-del-frame>`.

## Comandos (desde `ng-poc-ia-ds/`)

- `npx ng build` — tiene que terminar sin errores ni avisos.
- `npx ng test --watch=false --browsers=ChromeHeadless`
- `node tools/bricks-catalog.mjs show <tag...>` — API exacta de un componente de Bricks.
- `node tools/bricks-catalog.mjs find <texto>` — busca componentes por nombre.
- `npm run bricks:catalog` — regenera `docs/bricks-catalog.md` tras actualizar Bricks.
- `node tools/consumo-claude.mjs resumen --desde <ISO>` — consumo de Claude (modelo, llamadas,
  minutos y tokens) de agentes y orquestador. El hook `SubagentStop` de `.claude/settings.json`
  registra cada agente en `docs/consumo/registro.jsonl`.
- Vista previa: configuración `ng-poc-ia-ds` de `.claude/launch.json` (puerto 4210). El 4200 lo
  usa el `ng serve` del usuario: no lo detengas.

## Fuentes de verdad

| Para saber… | Se consulta… |
| --- | --- |
| Selector, props, valores, eventos y slots de un componente | El catálogo (`tools/bricks-catalog.mjs`), leído del paquete instalado |
| Qué componente de código corresponde a uno de Figma | Code Connect (MCP de Figma); si no hay mapeo, nombre + zeroheight |
| Cuándo y cómo usar un componente, pautas de contenido | zeroheight, styleguide «Bricks Design System» (id 101309) |
| Tokens | `src/styles/_tokens.scss`; set de zeroheight «Pacasmayo Foundations» (id 10361) |
| Pautas de uso ya leídas en zeroheight (resumen) | `docs/bricks-pautas.md`; solo lo que falte se busca en zeroheight |
| Comportamientos raros ya comprobados | `docs/bricks-notas.md` |

La documentación de zeroheight va por detrás del paquete publicado: ante un conflicto manda el
catálogo. Nunca uses una prop, un valor o un evento que el catálogo no liste.

## Estructura

- `src/app/layout/shell/` — header de Bricks y navegación; envuelve todas las rutas.
- `src/app/pages/` — páginas fijas de la app (bienvenida, Fábrica de pantallas en `/fabrica`, 404).
- `src/app/pages/fabrica/fabrica.data.ts` — arquitectura agéntica e informe de cada pantalla generada
  (cobertura, tiempos y sugerencias); se amplía al cerrar cada pantalla.
- `src/app/screens/<slug>/` — una carpeta por pantalla generada.
- `src/app/screens/screens.registry.ts` — registrar aquí una pantalla la publica en
  `/pantallas/<slug>` y la lista en `/pantallas`. Con `layout: 'full'` se muestra sin el header de
  la app (para diseños que traen su propio header de dashboard o sidenav).
- `src/styles/` — `_tokens.scss` (marca activa) y `_layout.scss` (mixin `page-gutter`).
- `docs/pantallas/<slug>.md` — ficha de cada pantalla generada.
- `docs/architecture/agentic-architecture.drawio` — diagrama draw.io de toda la arquitectura agéntica
  (6 páginas: arquitectura, flujo y decisiones, modelo de gobernanza, casos de uso y modelos, AS-IS local y TO-BE 2027 en la nube de Google). Ábrelo
  con draw.io o diagrams.net.
- `.claude/agents/` y `.claude/skills/` — agentes y skill del flujo, escritos en inglés; lo que se
  entrega (textos de pantallas, fichas, informe de `/fabrica`) sigue en español.

## Marca (librería core)

Bricks es multimarca (`BricksBrands`: pacasmayo, ayu, isicom, satelite, cantera, digou, pentagono,
makers-spring, generic, construyex, construyep, makers-summer, bilder, sig360, mantis, mezcla). Antes
de construir, `/generate-screen` confirma de qué marca es el diseño: la deduce de las evidencias del
frame (nombre del archivo, `theme=` de Code Connect, variables, colores) y, si no es clara o
contradice a la app, se la pregunta al usuario. La app tiene una sola marca activa: `pacasmayo`, en
`src/styles/_tokens.scss` (`@forward` de `pacas`) y `src/app/app-initializer.service.ts`
(`bricks-theme`). Cambiarla afecta a todas las pantallas: solo con confirmación del usuario.

## Reglas al escribir pantallas

- Componentes standalone que importan `NgComponentsLibraryModule`. Sin `CUSTOM_ELEMENTS_SCHEMA`.
- SCSS con `@use 'tokens' as *;` y solo tokens; márgenes de página con `layout.page-gutter`.
- Booleanos de Bricks con binding (`[inversed]="true"`), nunca `inversed="false"`.
- Textos en español, idénticos a los del diseño.
- Un cambio visual no está terminado hasta verlo en el navegador; si no se pudo comprobar, se dice.
- No se hace commit ni se instalan dependencias sin que el usuario lo pida.
