/**
 * Guion del recorrido animado de la Fábrica, escrito para equipos de negocio, producto y estrategia.
 * Cuenta el flujo de forma genérica, válida para cualquier pantalla: no depende de ninguna pantalla
 * concreta ni de sus cifras (las de cada pantalla están en su informe de `fabrica.data.ts`).
 */

export type ActorId = 'equipo' | 'figma' | 'analista' | 'mapeador' | 'bricks' | 'orquestador' | 'revisor' | 'app';

export interface Actor {
  id: ActorId;
  name: string;
  /** Qué es: persona, agente de IA, fuente… */
  kind: string;
  /** Centro del nodo en el diagrama (viewBox 960 × 380). */
  x: number;
  y: number;
  tone: 'persona' | 'agente' | 'orquestador' | 'fuente' | 'resultado';
  /** Nombre técnico del agente (o skill) que se invoca; solo los actores que lo son. */
  agent?: string;
}

export interface Move {
  from: ActorId;
  to: ActorId;
  /** Qué viaja de un actor a otro. */
  label: string;
}

export interface DecisionOption {
  label: string;
  detail: string;
  /** Pulso de la escena en el que se marca esta salida; sin valor, no se toma. */
  at?: number;
}

export interface Decision {
  question: string;
  /** Quién decide. */
  owner: string;
  options: DecisionOption[];
}

export interface Scene {
  id: string;
  phase: 'Inicio' | 'Análisis' | 'Mapeo' | 'Construcción' | 'Revisión' | 'Cierre' | 'Resultado';
  title: string;
  /** Qué pasa, en lenguaje llano. */
  what: string;
  /** Por qué importa al negocio. */
  why: string;
  actors: ActorId[];
  moves: Move[];
  decision?: Decision;
  metrics: string[];
}

export const ACTORS: Actor[] = [
  { id: 'equipo', name: 'Equipo', kind: 'Personas', x: 95, y: 200, tone: 'persona' },
  { id: 'figma', name: 'Diseño', kind: 'Figma', x: 270, y: 60, tone: 'fuente' },
  { id: 'analista', name: 'Analista', kind: 'Agente de IA', x: 480, y: 60, tone: 'agente', agent: 'figma-analyst' },
  { id: 'mapeador', name: 'Mapeador', kind: 'Agente de IA', x: 690, y: 60, tone: 'agente', agent: 'bricks-mapper' },
  { id: 'bricks', name: 'Bricks', kind: 'Sistema de diseño', x: 870, y: 60, tone: 'fuente' },
  { id: 'orquestador', name: 'Orquestador', kind: 'Coordina y construye', x: 480, y: 200, tone: 'orquestador', agent: '/generate-screen' },
  { id: 'revisor', name: 'Revisor', kind: 'Agente de IA', x: 480, y: 330, tone: 'agente', agent: 'screen-reviewer' },
  { id: 'app', name: 'App', kind: 'Pantalla publicada', x: 865, y: 200, tone: 'resultado' },
];

/** Conexiones fijas del diagrama. */
export const LINKS: [ActorId, ActorId][] = [
  ['equipo', 'orquestador'],
  ['orquestador', 'analista'],
  ['analista', 'figma'],
  ['orquestador', 'mapeador'],
  ['mapeador', 'bricks'],
  ['orquestador', 'revisor'],
  ['orquestador', 'app'],
  ['revisor', 'app'],
];

export const FLOW_SCENES: Scene[] = [
  {
    id: 'pedido',
    phase: 'Inicio',
    title: 'El equipo pide una pantalla',
    what:
      'Alguien de producto pega el enlace de un diseño de Figma y lanza /generate-screen. No hace falta un documento técnico ni una reunión de traspaso.',
    why: 'El punto de partida es el diseño que el negocio ya aprobó: no se reescribe lo que ya está decidido.',
    actors: ['equipo', 'orquestador'],
    moves: [{ from: 'equipo', to: 'orquestador', label: 'Enlace del diseño' }],
    metrics: ['1 comando'],
  },
  {
    id: 'lectura',
    phase: 'Análisis',
    title: 'Un agente lee el diseño',
    what:
      'El agente Analista recorre el diseño en Figma: qué bloques tiene, qué textos, qué componentes de la librería usa y cómo cambia en móvil. No decide nada sobre el código.',
    why: 'Separar «leer» de «construir» evita suposiciones: todo lo que viene después se apoya en lo que el diseño dice de verdad.',
    actors: ['orquestador', 'analista', 'figma'],
    moves: [
      { from: 'orquestador', to: 'analista', label: 'Encargo' },
      { from: 'analista', to: 'figma', label: 'Consulta el diseño' },
      { from: 'figma', to: 'analista', label: 'Estructura, textos y componentes' },
      { from: 'analista', to: 'orquestador', label: 'Ficha del diseño' },
    ],
    metrics: ['Solo lee, no escribe'],
  },
  {
    id: 'decision-dudas',
    phase: 'Análisis',
    title: 'Decisión: ¿el diseño deja dudas?',
    what:
      'Si el diseño deja algo abierto, el flujo se detiene y pregunta. Por ejemplo: si la pantalla va completa o dentro del layout de la app, cómo se adapta a móvil o qué mostrar donde el diseño no dice nada.',
    why: 'Las decisiones de producto las toma una persona. La IA no adivina: pregunta, y la respuesta queda escrita.',
    actors: ['orquestador', 'equipo'],
    moves: [
      { from: 'orquestador', to: 'equipo', label: 'Preguntas' },
      { from: 'equipo', to: 'orquestador', label: 'Respuestas' },
    ],
    decision: {
      question: '¿Hay dudas que cambien lo que se construye?',
      owner: 'Decide el equipo',
      options: [
        { label: 'No', detail: 'Se sigue directo al mapeo.' },
        { label: 'Sí: se pregunta antes de seguir', detail: 'Se responde y la decisión queda escrita en la ficha de la pantalla.', at: 0 },
      ],
    },
    metrics: ['0 suposiciones'],
  },
  {
    id: 'mapeo',
    phase: 'Mapeo',
    title: 'Otro agente traduce el diseño a Bricks',
    what:
      'El agente Mapeador busca, pieza a pieza, qué componente del sistema de diseño Bricks corresponde a cada elemento. Consulta los vínculos entre Figma y código (Code Connect), el catálogo de componentes y la guía de uso.',
    why: 'Se reutiliza lo que ya existe: menos código nuevo, la misma marca en todas las pantallas y menos mantenimiento.',
    actors: ['orquestador', 'mapeador', 'bricks'],
    moves: [
      { from: 'orquestador', to: 'mapeador', label: 'Ficha del diseño' },
      { from: 'mapeador', to: 'bricks', label: 'Busca equivalencias' },
      { from: 'bricks', to: 'mapeador', label: 'Componentes y estilos oficiales' },
      { from: 'mapeador', to: 'orquestador', label: 'Plan de construcción' },
    ],
    metrics: ['Reutiliza, no reinventa'],
  },
  {
    id: 'decision-pieza',
    phase: 'Mapeo',
    title: 'Decisión por cada pieza: ¿Bricks ya la tiene?',
    what:
      'Cada pieza de la pantalla pasa por la misma pregunta. Si Bricks no la tiene entera, se arma con piezas de Bricks; solo en último caso se escribe estilo propio, y siempre con los colores y medidas oficiales.',
    why: 'La gran mayoría de las piezas sale del sistema de diseño. Lo que falta se convierte en una sugerencia concreta para el equipo de Bricks.',
    actors: ['mapeador', 'bricks'],
    moves: [],
    decision: {
      question: '¿Existe un componente de Bricks para esta pieza?',
      owner: 'Decide el Mapeador con reglas fijas',
      options: [
        { label: 'Sí, tal cual', detail: 'Se usa el componente directamente.', at: 0 },
        { label: 'Casi: se combina con piezas de Bricks', detail: 'Composición con componentes oficiales.', at: 1 },
        { label: 'No: estilo propio con tokens', detail: 'Solo en último caso, y con los colores y medidas oficiales.', at: 2 },
      ],
    },
    metrics: ['Bricks primero'],
  },
  {
    id: 'construccion',
    phase: 'Construcción',
    title: 'El orquestador construye la pantalla',
    what:
      'Con el plan listo, el orquestador escribe la pantalla y la conecta a la aplicación. Es la única pieza del flujo que modifica la app.',
    why: 'Un solo responsable de escribir: los agentes aconsejan, el orquestador ejecuta. Siempre se sabe quién cambió qué.',
    actors: ['orquestador', 'app'],
    moves: [{ from: 'orquestador', to: 'app', label: 'Pantalla nueva' }],
    metrics: ['1 pantalla', 'textos idénticos al diseño'],
  },
  {
    id: 'revision',
    phase: 'Revisión',
    title: 'Un revisor independiente comprueba el resultado',
    what:
      'El Revisor no participó en la construcción: compila, ejecuta las pruebas, abre la pantalla en el navegador y la compara con el diseño en escritorio, tablet y móvil.',
    why: 'Es el control de calidad antes de que nadie la vea: encuentra lo que se le escapa a quien la construyó.',
    actors: ['orquestador', 'revisor', 'app'],
    moves: [
      { from: 'orquestador', to: 'revisor', label: 'Pantalla para revisar' },
      { from: 'revisor', to: 'app', label: 'La prueba en el navegador' },
      { from: 'app', to: 'revisor', label: 'Capturas y medidas' },
      { from: 'revisor', to: 'orquestador', label: 'Hallazgos' },
    ],
    metrics: ['Independiente de quien construyó'],
  },
  {
    id: 'decision-revision',
    phase: 'Revisión',
    title: 'Decisión: ¿pasa la revisión?',
    what:
      'Si la ronda encuentra diferencias con el diseño o reglas incumplidas, el orquestador las corrige y el Revisor vuelve a mirar solo esos puntos.',
    why: 'Nada pasa a cierre con errores bloqueantes. Cada vuelta deja constancia de qué se encontró y cómo se resolvió.',
    actors: ['revisor', 'orquestador', 'app'],
    moves: [
      { from: 'revisor', to: 'orquestador', label: 'Hallazgos' },
      { from: 'orquestador', to: 'app', label: 'Correcciones' },
      { from: 'revisor', to: 'app', label: 'Verifica lo corregido' },
    ],
    decision: {
      question: '¿La pantalla coincide con el diseño y cumple las reglas?',
      owner: 'Decide el Revisor',
      options: [
        { label: 'No: se corrige y se revisa otra vez', detail: 'Hay hallazgos: el orquestador corrige y el Revisor verifica.', at: 0 },
        { label: 'Sí: pasa a cierre', detail: 'Sin errores bloqueantes; lo menor queda anotado como pendiente.', at: 2 },
      ],
    },
    metrics: ['Máximo 2 rondas'],
  },
  {
    id: 'cierre',
    phase: 'Cierre',
    title: 'Cierre: ficha, informe y sugerencias',
    what:
      'El orquestador documenta la pantalla, añade su informe a esta página y entrega al equipo sugerencias para Bricks, para el diseño y para el propio flujo.',
    why: 'Cada pantalla deja aprendizaje: por ejemplo, sugerencias como componentes que le faltan a Bricks o vínculos de Figma desactualizados.',
    actors: ['orquestador', 'app', 'equipo'],
    moves: [
      { from: 'orquestador', to: 'app', label: 'Ficha e informe' },
      { from: 'orquestador', to: 'equipo', label: 'Resumen y sugerencias' },
    ],
    metrics: ['Ficha + informe'],
  },
  {
    id: 'decision-publicar',
    phase: 'Cierre',
    title: 'Decisión humana: ¿cambiar algo compartido?',
    what:
      'Lo que afecta a otros equipos, como escribir en Figma o en la documentación de Bricks, nunca se hace solo: el flujo pide permiso. Por ejemplo, publicar vínculos nuevos de Code Connect en Figma solo ocurre si el equipo lo aprueba.',
    why: 'La IA trabaja dentro de límites claros; lo que es de todos sigue en manos de las personas.',
    actors: ['orquestador', 'equipo'],
    moves: [
      { from: 'orquestador', to: 'equipo', label: '¿Publico en Figma?' },
      { from: 'equipo', to: 'orquestador', label: 'Respuesta del equipo' },
    ],
    decision: {
      question: '¿Se publican los vínculos nuevos de Code Connect en Figma?',
      owner: 'Decide el equipo',
      options: [
        { label: 'Sí', detail: 'Cambia la librería que usa todo el equipo de diseño.' },
        { label: 'Ahora no', detail: 'Queda como sugerencia pendiente.', at: 1 },
      ],
    },
    metrics: ['0 cambios sin permiso'],
  },
  {
    id: 'resultado',
    phase: 'Resultado',
    title: 'Resultado: pantalla publicada',
    what:
      'La pantalla queda publicada en la app, con su ficha, su informe de cobertura y sus sugerencias. El equipo la abre y la valida.',
    why: 'Menos tiempo del diseño al producto, la marca garantizada por el sistema de diseño y cada decisión trazable.',
    actors: ['app', 'equipo'],
    moves: [{ from: 'app', to: 'equipo', label: 'Pantalla lista para validar' }],
    metrics: ['Con Bricks', 'Textos fieles al diseño', 'Decisiones trazables'],
  },
];
