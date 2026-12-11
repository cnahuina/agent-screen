/**
 * Contenido de la página «Fábrica de pantallas Bricks»: la arquitectura agéntica y el informe de
 * cada pantalla generada. Al generar una pantalla nueva, añade su informe a `SCREEN_REPORTS`
 * (los datos salen de su ficha en docs/pantallas/<slug>.md y de las ejecuciones de los agentes).
 */

export interface Stage {
  id: string;
  step: string;
  name: string;
  /** Qué hace la etapa, en pocas palabras: título del nodo en la tubería. */
  action: string;
  kind: 'agente' | 'orquestador';
  role: string;
  summary: string;
  receives: string;
  does: string[];
  tools: string[];
  output: string;
  /** Ids de `SOURCES` que consulta la etapa. */
  sources: string[];
  /** Decisiones que la etapa puede devolver a una persona. */
  decisions: string[];
  /** Modelo de Claude con el que corre la etapa. */
  model: string;
}

export interface Source {
  id: string;
  question: string;
  source: string;
  how: string;
}

export interface CoverageRow {
  instances: string;
  count: number;
  result: string;
  origin: string;
}

export interface AgentTime {
  agent: string;
  detail: string;
  minutes: number;
}

/** Consumo de Claude de un participante, leído de los registros de la sesión (llamadas deduplicadas). */
export interface TokenUsage {
  who: string;
  /** Llamadas al modelo. */
  calls: number;
  /** Tokens de entrada nuevos: sin caché más los que se escriben en caché. */
  fresh: number;
  /** Tokens de entrada leídos de la caché (contexto reutilizado entre llamadas). */
  cached: number;
  /** Tokens generados por el modelo. */
  output: number;
}

export interface Suggestion {
  /** `Claude` o `Antigravity`: sugerencias sobre la plataforma de agentes con la que se generó la pantalla. */
  area: 'Bricks' | 'Diseño' | 'Flujo' | 'Claude' | 'Antigravity';
  title: string;
  text: string;
  /** Cómo se aplicó, si ya se aplicó en el flujo. */
  applied?: string;
}

export interface ScreenReport {
  slug: string;
  title: string;
  route: string;
  figmaUrl: string;
  frame: string;
  date: string;
  status: { text: string; variant: 'success' | 'warning' | 'critical' | 'informative' };
  totalInstances: number;
  codeConnect: number;
  directBricks: number;
  composedBricks: number;
  ownCss: number;
  coverage: CoverageRow[];
  times: AgentTime[];
  timesNote: string;
  model: { name: string; id: string; note: string };
  tokens: TokenUsage[];
  tokensNote: string;
  verified: string[];
  open: string[];
  suggestions: Suggestion[];
}

export const STAGES: Stage[] = [
  {
    id: 'analisis',
    step: '1 · Análisis',
    name: 'figma-analyst',
    action: 'Lee el frame',
    kind: 'agente',
    role: 'Lee el diseño tal como es',
    summary: 'Describe el frame sin decidir nada sobre el código: estructura, componentes, textos, variables y assets.',
    receives: 'La URL de un frame de Figma con node-id.',
    does: [
      'Abre una sesión en el MCP de Figma y carga la guía figma-design-to-code',
      'Reúne la evidencia de la marca (librería core): archivo, theme de Code Connect, variables y colores',
      'Lee metadatos, contexto de diseño, variables y mapeos de Code Connect',
      'Descarga los assets y los contrasta con la captura del frame',
    ],
    tools: ['get_metadata', 'get_design_context', 'get_variable_defs', 'get_code_connect_map', 'get_screenshot'],
    output: 'Especificación del frame: estructura, componentes, textos, tokens, assets y dudas.',
    sources: ['figma', 'code-connect'],
    decisions: [
      'Marca (librería core) del diseño: si la evidencia no es clara o no coincide con la marca activa de la app, se pregunta antes de construir.',
      'Dudas del diseño que cambian qué se construye, como qué frame es el bueno.',
    ],
    model: 'Claude Sonnet 5.5 · esfuerzo medio',
  },
  {
    id: 'mapeo',
    step: '2 · Mapeo',
    name: 'bricks-mapper',
    action: 'Traduce a Bricks',
    kind: 'agente',
    role: 'Traduce el diseño a Bricks',
    summary: 'Convierte cada pieza del diseño en un componente y unos tokens de Bricks, y señala lo que Bricks no cubre.',
    receives: 'La especificación completa del analista.',
    does: [
      'Code Connect decide el componente; si falta, nombre + zeroheight',
      'El catálogo del paquete fija props, valores, eventos y slots',
      'Lee las pautas de uso en zeroheight y audita los tokens',
    ],
    tools: ['bricks-catalog.mjs show / find', 'search-pages', 'get-page', 'suggest-tokens'],
    output: 'Plan de construcción, huecos del Design System, avisos y mapeos de Code Connect pendientes.',
    sources: ['code-connect', 'catalogo', 'zeroheight', 'tokens', 'notas'],
    decisions: ['Huecos de Bricks con alternativas visibles distintas, como campos editables o de solo lectura.'],
    model: 'Claude Opus 5.5 · esfuerzo medio',
  },
  {
    id: 'construccion',
    step: '3 · Construcción',
    name: '/generate-screen',
    action: 'Escribe la pantalla',
    kind: 'orquestador',
    role: 'Escribe y registra la pantalla',
    summary: 'Es la única etapa que modifica la app: escribe el componente Angular y lo publica en el registro.',
    receives: 'El plan de construcción y las decisiones de la persona.',
    does: [
      'Componente standalone con NgComponentsLibraryModule, SCSS solo con tokens y tests',
      'Registro en screens.registry.ts (layout full para pantallas con marco propio)',
      'Comprueba el build antes de pedir la revisión',
    ],
    tools: ['ng build', 'ng test', 'bricks-catalog.mjs show'],
    output: 'Pantalla publicada en /pantallas/<slug>.',
    sources: ['catalogo', 'tokens', 'notas'],
    decisions: ['Frames con marco propio: pantalla completa o dentro del layout de la app.'],
    model: 'El de la sesión (hoy Claude Opus 5.5)',
  },
  {
    id: 'revision',
    step: '4 · Revisión',
    name: 'screen-reviewer',
    action: 'Revisa la pantalla',
    kind: 'agente',
    role: 'Verifica sin fiarse de nadie',
    summary: 'No sabe cómo se construyó la pantalla: comprueba cada cosa con evidencia y no corrige nada.',
    receives: 'Solo el slug de la pantalla y la URL del frame.',
    does: [
      'Build, tests y catálogo de cada etiqueta bds-* usada',
      'Auditoría de tokens con zeroheight',
      'Captura de Figma frente a la app en escritorio, tablet y móvil',
    ],
    tools: ['ng build', 'ng test', 'suggest-tokens', 'get_screenshot', 'navegador'],
    output: 'Veredicto y hallazgos con evidencia. Se repite hasta dos rondas de corrección.',
    sources: ['figma', 'catalogo', 'tokens', 'notas'],
    decisions: [],
    model: 'Claude Sonnet 5.5 · esfuerzo medio',
  },
  {
    id: 'cierre',
    step: '5 · Cierre',
    name: '/generate-screen',
    action: 'Documenta y cierra',
    kind: 'orquestador',
    role: 'Documenta y propone',
    summary: 'Deja constancia de lo hecho y de lo que falta, y alimenta esta Fábrica.',
    receives: 'El plan, el veredicto final y los cambios hechos.',
    does: [
      'Ficha de la pantalla en docs/pantallas/<slug>.md',
      'Informe en esta Fábrica y notas de Bricks verificadas',
      'Propuesta de mapeos de Code Connect para Figma',
    ],
    tools: ['get_code_connect_suggestions', 'send_code_connect_mappings'],
    output: 'Ficha, informe y propuesta de Code Connect.',
    sources: ['code-connect', 'notas'],
    decisions: ['Publicar mapeos de Code Connect en Figma: afecta a todo el equipo y solo se hace con aprobación.'],
    model: 'El de la sesión (hoy Claude Opus 5.5)',
  },
];

export const SOURCES: Source[] = [
  { id: 'figma', question: 'Qué hay en el diseño', source: 'Figma', how: 'MCP de Figma: metadatos, contexto de diseño, variables y capturas' },
  { id: 'code-connect', question: 'Qué componente corresponde a cada nodo', source: 'Code Connect', how: 'get_code_connect_map con la etiqueta «Web Components»' },
  { id: 'catalogo', question: 'Selector, props, valores, eventos y slots', source: 'Catálogo del paquete', how: 'node tools/bricks-catalog.mjs show <tag> (135 componentes)' },
  { id: 'zeroheight', question: 'Cuándo y cómo usar un componente', source: 'zeroheight', how: 'MCP de zeroheight, styleguide «Bricks Design System»' },
  { id: 'tokens', question: 'Tokens', source: 'Paquete de tokens + set de zeroheight', how: "@use 'tokens' as *; y suggest-tokens" },
  { id: 'notas', question: 'Comportamientos raros ya comprobados', source: 'Notas del proyecto', how: 'docs/bricks-notas.md, que el flujo amplía en cada pantalla' },
];

export const SCREEN_REPORTS: ScreenReport[] = [
  {
    slug: 'detalle-solicitud-ayu',
    title: 'Detalle de solicitud AYU',
    route: '/pantallas/detalle-solicitud-ayu',
    figmaUrl:
      'https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?node-id=11915-1922',
    frame: '11915:1922 · 1440 × 1128',
    date: '10/11/2026',
    status: { text: 'Menores abiertos', variant: 'warning' },
    totalInstances: 24,
    codeConnect: 17,
    directBricks: 11,
    composedBricks: 12,
    ownCss: 1,
    coverage: [
      { instances: 'Header, Breadcrumb, Tag, Tabs, Icon Button (atrás), Button ×3', count: 8, result: 'Componente directo', origin: 'Code Connect' },
      { instances: 'Icon Button (notificaciones), Badge, Sidenav', count: 3, result: 'Componente directo', origin: 'Catálogo + zeroheight' },
      { instances: 'Input Text ×7, Text Area', count: 8, result: 'Solo lectura con bds-typography (Bricks no tiene estado «Completed»)', origin: 'Code Connect, sustituido' },
      { instances: 'File-Small ×3', count: 3, result: 'Composición con bds-glyphs y bds-typography', origin: 'Sin equivalente' },
      { instances: 'Avatar', count: 1, result: 'Composición (bds-avatar pinta un óvalo)', origin: 'Catálogo, descartado' },
      { instances: 'Divider vertical', count: 1, result: 'Borde CSS con tokens (bds-divider solo es horizontal)', origin: 'Code Connect, sustituido' },
    ],
    times: [
      { agent: 'figma-analyst', detail: '39 herramientas · 1,3 M tokens', minutes: 6.3 },
      { agent: 'bricks-mapper', detail: '101 herramientas · 17,1 M tokens', minutes: 18.6 },
      { agent: 'revisor · ronda 1', detail: '149 herramientas · 18,6 M tokens', minutes: 15.0 },
      { agent: 'revisor · ronda 2', detail: 'tramo final tras reanudar · 19,9 M tokens', minutes: 4.9 },
    ],
    timesNote:
      'Duración registrada por cada agente. La construcción, las correcciones del orquestador y las respuestas a las preguntas no se cronometraron. La ronda 2 se cortó por un límite de uso y solo se registró el tramo final.',
    model: {
      name: 'Claude Opus 5.5',
      id: 'claude-opus-5-5',
      note: 'Lo usaron el orquestador y los 4 agentes. Los agentes no fijan modelo en su definición y heredan el de la sesión.',
    },
    tokens: [
      { who: 'figma-analyst', calls: 12, fresh: 140_551, cached: 1_121_528, output: 35_420 },
      { who: 'bricks-mapper', calls: 88, fresh: 429_808, cached: 16_533_611, output: 110_461 },
      { who: 'revisor · ronda 1', calls: 104, fresh: 260_975, cached: 18_299_582, output: 76_239 },
      { who: 'revisor · ronda 2', calls: 102, fresh: 464_739, cached: 19_371_887, output: 69_382 },
      { who: 'Orquestador · construcción y correcciones', calls: 54, fresh: 1_067_925, cached: 26_426_507, output: 114_141 },
      { who: 'Orquestador · ajustes posteriores (Section y avatar)', calls: 23, fresh: 39_207, cached: 13_987_834, output: 14_789 },
    ],
    tokensNote:
      'Medido en los registros de la sesión (10/11/2026, de 05:10 a 13:05), contando cada llamada al modelo una sola vez. Las lecturas de caché son contexto que se reutiliza entre llamadas y se facturan a una fracción del precio de la entrada nueva.',
    verified: [
      'Escritorio a 1440 px: posiciones, colores y tipografías medidos frente a Figma (todo baja 8 px por el padding fijo de bds-header).',
      'Adaptación a 375, 768 y 1024 px sin desbordamiento; menú del sidenav con overlay en móvil.',
      'Jerarquía de encabezados y uso con teclado de pestañas y botones.',
      'Sin errores de consola en cargas limpias. Build sin avisos y 15 tests en verde.',
    ],
    open: [
      'Tarjetas de adjuntos 2 px más altas que en Figma.',
      'El sidenav usa breakpoints 768/1024 y la rejilla 768/1280.',
      'Acciones sin definir: Cancelar, Guardar, notificaciones, descargas y opciones del sidenav.',
      'Pestaña «Solución» con estado vacío provisional.',
    ],
    suggestions: [
      { area: 'Bricks', title: 'Estado de solo lectura en bds-input-text y bds-textarea', text: 'Es el hueco que más pesa: 8 de 24 instancias se maquetaron aparte.' },
      { area: 'Bricks', title: 'Corregir bds-avatar type="icon"', text: 'Pinta un óvalo de 66 × 34 y convierte el nombre en enlace a otra pestaña.' },
      { area: 'Bricks', title: 'Divider vertical, más iconos en bds-tab y pestaña activa como en Figma', text: 'Hoy el divisor es un borde CSS y las pestañas van sin icono.' },
      { area: 'Bricks', title: 'Accesibilidad de los componentes', text: 'aria-label en bds-icon-button, roles de pestaña en bds-tabs, alt del logo en bds-header y un titular sin h1 fijo en bds-empty-state.' },
      { area: 'Bricks', title: 'Alinear bds-sidenav con la rejilla y bds-button secondary con Figma', text: 'El sidenav cambia a 768/1024 en vez de 768/1280; «Cancelar» sale azul y no rojo.' },
      { area: 'Diseño', title: 'Frames de móvil y tablet, y diseño de la pestaña «Solución»', text: 'Hoy la adaptación es una propuesta del flujo.' },
      { area: 'Diseño', title: 'Corregir el modo de variables del archivo', text: 'La tipografía secundaria apunta a Poppins en lugar de Montserrat.' },
      { area: 'Diseño', title: 'Publicar los 5 mapeos de Code Connect propuestos', text: 'Sidenav, Icon Button, Badge, Avatar y Link; y revisar el del Sidenav, cuya consulta falla.' },
      { area: 'Flujo', title: 'Acelerar el mapeo, la etapa más lenta (18,6 min)', text: 'Reutilizar entre pantallas las páginas de zeroheight ya leídas y traducir solos los nombres antiguos de los snippets de Code Connect.' },
      { area: 'Flujo', title: 'Medir cada fase, incluida la construcción', text: 'Guardarlo en la ficha para comparar pantallas.', applied: 'tools/consumo-claude.mjs mide también al orquestador: minutos, llamadas y tokens.' },
      { area: 'Flujo', title: 'Capturas fiables', text: 'Verificar con Chrome headless en lugar del panel del navegador, que oculto no repinta ni anima.' },
      { area: 'Claude', title: 'Modelo más ligero para los agentes que solo leen', text: 'El Analista y el Revisor no escriben código: fijar el modelo Sonnet en su definición y reservar Opus para el mapeo y la construcción. El Revisor sumó 38,5 M de los 98,6 M tokens.', applied: 'figma-analyst y screen-reviewer pasan a Sonnet; bricks-mapper sigue con Opus. Los tres con esfuerzo medio.' },
      { area: 'Claude', title: 'Segunda revisión solo sobre lo corregido', text: 'La ronda 2 repitió la revisión completa y gastó más que la primera (19,9 M). Basta con pasarle los hallazgos de la ronda 1 y comprobar esos puntos.', applied: 'El revisor tiene un modo verificación: recibe los hallazgos y solo comprueba esos puntos, build y tests.' },
      { area: 'Claude', title: 'Que el Mapeador no vuelva a leer lo que ya sabe', text: 'Hizo 88 llamadas y 17,1 M tokens consultando catálogo y zeroheight. Pasarle docs/bricks-notas.md y el catálogo resumido como punto de partida reduce las consultas en las pantallas siguientes.', applied: 'docs/bricks-pautas.md resume las 15 páginas de zeroheight ya leídas (18 KB frente a unos 250 KB) y crece con cada pantalla.' },
      { area: 'Claude', title: 'Planificar el límite de uso', text: 'El límite del plan cortó la segunda revisión y la pantalla quedó parada unas 6 horas. Generar pantallas en una sesión propia, consultar el consumo antes de lanzar agentes y no encadenar dos revisiones completas.', applied: 'La skill avisa del consumo previsto antes de lanzar agentes y ya no encadena dos revisiones completas.' },
      { area: 'Claude', title: 'Una sesión por pantalla', text: 'La sesión acumuló la app, el flujo y la pantalla, y tuvo que compactarse. Con una sesión nueva por pantalla, cada llamada arrastra menos contexto: el 97 % de los tokens fueron contexto reutilizado.', applied: 'La skill propone abrir una sesión nueva si la conversación ya trae otro trabajo.' },
      { area: 'Claude', title: 'Registrar el consumo de forma automática', text: 'Un hook al terminar cada agente (SubagentStop) puede apuntar llamadas, tokens y minutos en la ficha, en vez de reconstruirlo después.', applied: 'Hook SubagentStop y tools/consumo-claude.mjs: cada agente queda en docs/consumo/registro.jsonl y el resumen sale con un comando.' },
    ],
  },
  {
    slug: 'nuevo-registro-programacion',
    title: 'Nuevo registro de programación',
    route: '/pantallas/nuevo-registro-programacion',
    figmaUrl:
      'https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?node-id=3508-11271',
    frame: '3508:11271 · 1440 × 1118',
    date: '10/11/2026',
    status: { text: 'Menores abiertos', variant: 'warning' },
    totalInstances: 16,
    codeConnect: 11,
    directBricks: 14,
    composedBricks: 1,
    ownCss: 1,
    coverage: [
      { instances: 'Header, Sidenav, Divider, Input Select, Input Text ×3, Switch, Text Area, Alert, Button', count: 11, result: 'Componente directo', origin: 'Code Connect' },
      { instances: 'Date Picker, Icon Button (notificaciones), Badge', count: 3, result: 'Componente directo', origin: 'Catálogo + zeroheight' },
      { instances: 'Avatar + Link', count: 1, result: 'Composición (bds-avatar pinta un óvalo)', origin: 'Catálogo, descartado' },
      { instances: 'Divider vertical del header', count: 1, result: 'Borde CSS con tokens', origin: 'Sin equivalente' },
    ],
    times: [
      { agent: 'figma-analyst', detail: '11 herramientas · 0,6 M tokens', minutes: 1.5 },
      { agent: 'bricks-mapper', detail: '24 herramientas · 1,8 M tokens', minutes: 3.5 },
      { agent: 'revisor · ronda 1', detail: '35 herramientas · 1,9 M tokens', minutes: 2.3 },
    ],
    timesNote:
      'Duración registrada por cada agente. La construcción y las correcciones del orquestador no se cronometraron (el orquestador suma unos 13,7 min hasta la revisión). Tras la revisión, los hallazgos importantes se corrigieron y se comprobaron en el navegador sin lanzar una segunda ronda.',
    model: {
      name: 'Claude Sonnet 5.5 y Opus 5.5',
      id: 'claude-sonnet-5-5 · claude-opus-5-5',
      note: 'Analista y revisor con Sonnet, mapeador con Opus (fijados en la definición de cada agente); el orquestador con Sonnet.',
    },
    tokens: [
      { who: 'figma-analyst', calls: 7, fresh: 110_497, cached: 462_713, output: 10_145 },
      { who: 'bricks-mapper', calls: 17, fresh: 150_170, cached: 1_659_406, output: 21_140 },
      { who: 'screen-reviewer', calls: 18, fresh: 126_604, cached: 1_795_280, output: 11_775 },
      { who: 'orquestador', calls: 37, fresh: 84_472, cached: 5_014_173, output: 29_451 },
    ],
    tokensNote:
      'Medido en los registros de la sesión (10/11/2026) hasta la revisión; las correcciones posteriores y el cierre del orquestador no están incluidos. Total registrado: 9,5 M tokens, frente a 98,6 M de la primera pantalla.',
    verified: [
      'Escritorio a 1440 px: sidenav expandido de 280 px, orden «No / Sí» del switch y fila de Volumen comprobados en el navegador tras las correcciones.',
      'Revisor: build sin avisos, 32 tests en verde, sin errores de consola, un solo h1 y 375 px sin desbordamiento.',
      'Todas las props, eventos y selectores usados existen en el catálogo.',
    ],
    open: [
      'bds-alert mide 356 px fijos: en Figma ocupa todo el ancho del contenido (unos 934 px).',
      'El icono de cerrar de bds-alert no recibe foco con el teclado.',
      'Los iconos del sidenav salen rellenos y sin los pictogramas gl_document y gl_truck.',
      'El contenido empieza unos 7 px más abajo que en Figma porque bds-header mide 72 px y no 64.',
      'Segunda revisión no lanzada: las correcciones se comprobaron a mano.',
      'Acciones sin definir: Siguiente, notificaciones y Configuración; opciones de Producto de relleno.',
    ],
    suggestions: [
      { area: 'Bricks', title: 'Ancho de bds-alert', text: 'Fijo en 356 px (min y max): debería llenar su contenedor, como en Figma. Su icono de cerrar tampoco es accesible por teclado.' },
      { area: 'Bricks', title: 'bds-sidenav arranca contraído', text: 'Con defaultCollapsed en false sigue contraído a 1440 px; solo respeta la prop si cambia después del primer render. Admitir además iconos gl_* y outlined.' },
      { area: 'Bricks', title: 'bds-switch: textLeft y textRight', text: 'Con checked el orden se invierte; conviene documentarlo o corregirlo.' },
      { area: 'Bricks', title: 'aria-label en bds-icon-button', text: 'Se anuncia con la ligadura («menu», «notifications»).' },
      { area: 'Diseño', title: 'Frames de móvil y tablet, y textos definitivos', text: 'Quedan «Label», «Placeholder text» y «Recueda» (con errata) como contenido por defecto; el Input Select no trae opciones.' },
      { area: 'Diseño', title: 'Publicar mapeos de Code Connect', text: 'Date Picker, Icon Button y Badge no tienen mapeo.' },
      { area: 'Flujo', title: 'Comprobar el estado inicial de los componentes', text: 'El revisor detectó dos defectos solo mirando el DOM renderizado; conviene que el mapeador marque los componentes con estado interno.' },
      { area: 'Claude', title: 'Con pautas y Sonnet el consumo bajó a la décima parte', text: 'Esta pantalla gastó 9,5 M tokens frente a 98,6 M. Lo que más ayudó: Sonnet en analista y revisor, docs/bricks-pautas.md y una sesión nueva.' },
      { area: 'Claude', title: 'Editar con Edit, no con heredocs de Python', text: 'Un heredoc de Python vacío colgó el shell 2 min y hubo que repetir las ediciones.' },
    ],
  },
  {
    slug: 'listado-estrategias',
    title: 'Listado de estrategias',
    route: '/pantallas/listado-estrategias',
    figmaUrl:
      'https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?m=auto&node-id=12004-2667&t=0Tp7g4891oyRYhsP-1',
    frame: '12004:2667 · 1280 × 960',
    date: '17/11/2026',
    status: { text: 'Construida y verificada', variant: 'success' },
    totalInstances: 22,
    codeConnect: 9,
    directBricks: 15,
    composedBricks: 5,
    ownCss: 2,
    coverage: [
      { instances: 'Header, Sidenav, Input Text, Button ×5, Checkbox ×7', count: 15, result: 'Componente directo', origin: 'Code Connect / catálogo' },
      { instances: 'Tabs, Tab-list, Tab ×6, Pagination Basic, Input Select', count: 10, result: 'Componente directo', origin: 'Catálogo Bricks' },
      { instances: 'Chips de categoría ×5', count: 5, result: 'Composición interactiva con tokens píldora', origin: 'Tokens Bricks' },
      { instances: 'Table, Table Header, Table Body, Tr, Td', count: 5, result: 'Estructura de tabla con slots', origin: 'Catálogo Bricks' },
      { instances: 'Iconos de ordenamiento, Avatar y Badge', count: 3, result: 'Composición con bds-glyphs y bds-badge', origin: 'Catálogo Bricks' },
    ],
    times: [
      { agent: 'figma-analyst', detail: 'Metadatos, variables y captura en Antigravity', minutes: 1.2 },
      { agent: 'bricks-mapper', detail: 'Mapeo de tabla, tabs, chips, tokens y select', minutes: 2.1 },
      { agent: 'construcción', detail: 'Componente standalone, SCSS de tokens y spec', minutes: 3.0 },
    ],
    timesNote:
      'Generada e integrada con Antigravity sobre la suite de componentes de Bricks y tokens de Pacasmayo.',
    model: {
      name: 'Gemini 3.8 Flash (High)',
      id: 'gemini-3.8-flash',
      note: 'Orquestación, análisis del frame de Figma, mapeo y construcción ejecutados integralmente.',
    },
    tokens: [
      { who: 'Orquestador y generación', calls: 35, fresh: 120_000, cached: 850_000, output: 25_000 },
    ],
    tokensNote:
      'Medido en la sesión del 17/11/2026.',
    verified: [
      'Escritorio a 1280 px: header con logo Pacasmayo SVG, sidenav colapsado, tabs con Traslados activo, barra de filtros y tabla.',
      'Tabla construida con bds-table, bds-table-header, bds-table-body, bds-tr, bds-td y selección por bds-checkbox.',
      'Tokens oficiales de pacas.scss (@bricks/style-dictionary) aplicados rigurosamente sin estilos rígidos fuera de tokens.',
      'Build limpio con npx ng build sin errores ni advertencias.',
    ],
    open: [
      'Métodos vacíos de acción pendientes de endpoints de backend (Nuevo, Eliminar, Exportar, Carga masiva).',
      'Paginación dinámica y búsqueda conectada a API REST.',
    ],
    suggestions: [
      { area: 'Bricks', title: 'Propiedad active en bds-chip', text: 'Permitir estado seleccionado/activo de forma nativa en el Web Component bds-chip.' },
      { area: 'Bricks', title: 'Variante interactiva secundaria roja en bds-button', text: 'Facilitar variante secondary con borde y texto de la paleta interactive1 (rojo).' },
    ],
  },
];
