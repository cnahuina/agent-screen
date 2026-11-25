# Detalle de solicitud AYU

- **Figma:** [Solicitudes_AYU/Detalle-Datos_generales](https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?node-id=11915-1922)
  (frame `11915:1922`, escritorio 1440 × 1128).
- **Ruta:** `/pantallas/detalle-solicitud-ayu`, a pantalla completa (`layout: 'full'`).
- **Código:** `src/app/screens/detalle-solicitud-ayu/`.
- **Generada:** 2026-11-10 con `/generate-screen`, sobre `@bricks/ng-components` 1.4.6.

## Decisiones del usuario

| Pregunta | Decisión |
| --- | --- |
| El frame trae su propio header de dashboard y sidenav | Pantalla completa, sin el header de la app |
| Figma solo tiene escritorio | Adaptar a móvil y tablet con la rejilla de Bricks (propuesta, no diseño) |
| Campos en estado «Completed», que Bricks no implementa | Solo lectura: etiqueta y valor como texto |
| Pestaña «Solución» sin diseño | `bds-empty-state` con el texto provisional «Aún no hay una solución registrada» |

Decisiones tomadas en el flujo:

- **«Enviar solución» deshabilitado:** es lo que muestra la captura, aunque Code Connect dice `disabled=false`.
- **Tipografía:** Montserrat también en el título. Figma usa Poppins por un modo de variables de otra
  marca; el paquete y zeroheight fijan Montserrat para Pacasmayo.
- **Flecha atrás:** lleva a `/pantallas`. Es una decisión del POC: a pantalla completa no hay otra
  salida; el destino real está pendiente.

## Componentes

| Instancia de Figma | Bricks | Origen del mapeo |
| --- | --- | --- |
| Header 11915:1923 | `bds-header` con el logo descargado en `url` | Code Connect |
| Icon Button de notificaciones | `bds-icon-button iconText="notifications" background="ghost"` | catálogo + zeroheight |
| Badge | `bds-badge type="notification" [active]="true"` | catálogo + zeroheight |
| Avatar (círculo con el icono `person`) | composición: `bds-typography variant="label_sm_medium_tight"` + círculo con `bds-glyphs name="person"` | sin Code Connect; `bds-avatar` descartado (ver huecos) |
| Sidenav 11915:1925 | `bds-sidenav variant="dashboard"` con `navigationList` | catálogo (Code Connect falló) |
| Icon Button 11926:8595 (flecha atrás, Section 11926:8439) | `bds-icon-button iconText="keyboard_arrow_left" background="fill"` | Code Connect |
| Breadcrumb 9:11084 | `bds-breadcrumbs [icon]="true" [items]` | Code Connect |
| Título «Detalle de solicitud» | `bds-typography` (32 / 24 / 20 px según dispositivo) dentro de `h1` | catálogo + zeroheight |
| «Solicitud ABC123» | `bds-typography variant="subtitle_xxl"` dentro de `h2` | catálogo + zeroheight |
| Tag «Pendiente» | `bds-tag variant="warning"` | Code Connect |
| Button «Enviar solución» | `bds-button variant="primary" [disabled]="true"` | Code Connect |
| Tabs 11920:5513 | `bds-tabs` + `bds-tab-list` + `bds-tab` ×2 + `bds-tab-panel` ×2 | Code Connect |
| Título «Datos generales» | `bds-typography variant="subtitle_xl"` dentro de `h3` | catálogo + zeroheight |
| Input Text ×7 y Text Area («Completed») | lista `dl` con `bds-typography` (etiqueta `label_xxs_medium_distant`, valor `body_sm_medium`) | Code Connect, sustituido por solo lectura |
| File-Small ×3 | maquetación propia con `bds-glyphs` y `bds-typography` | sin equivalente |
| Divider vertical 11915:1934 | borde izquierdo del panel, mismo color y opacidad | Code Connect (`bds-divider` solo es horizontal) |
| Buttons «Cancelar» / «Guardar» | `bds-button` secondary / primary, `width="160"` | Code Connect |

Assets en `public/images/detalle-solicitud-ayu/`: logo Construye Experto e icono `expanded_area`. El
resto de iconos los pintan componentes de Bricks con el mismo glifo de Material.

## Huecos del Design System

| Hueco | Alternativa tomada | Qué se pierde |
| --- | --- | --- |
| `bds-input-text` y `bds-textarea` no tienen estado «Completed» ni `readonly` | Texto con etiqueta, maquetado con tokens | Edición e integración con formularios |
| `bds-tabs`: pestaña activa con fondo `neutral-light`, sin radio y peso 500 | Aspecto del componente | Fondo `interactive2-lightest`, radio derecho y negrita del diseño |
| `bds-tab` solo admite 5 iconos; `person` no está | Pestañas sin icono | Icono de las pestañas |
| `bds-divider` no tiene variante vertical | Borde del panel | Uso del componente mapeado |
| `bds-sidenav` contraído oculta el copyright y usa iconos rellenos | Aspecto del componente | «© 2024» y los iconos Outlined |
| `bds-sidenav` exige `text` en cada opción | «Opción 1» … «Opción 10» (solo se ven al abrirlo en móvil) | — |
| `bds-header` tiene 16 px de padding fijo | Solo se ajusta el lateral a 40 | Mide 72 px en vez de 64 |
| `bds-avatar type="icon"` pinta un óvalo de 66 × 34 en vez del círculo de 32, y convierte el nombre en enlace a otra pestaña | Composición con `bds-typography` y `bds-glyphs` | El componente de Bricks; el nombre ya no es enlace (no tenía destino) |
| File-Small no existe en Bricks | Maquetación propia | Estados del componente |
| `bds-button variant="secondary"` pinta borde y texto azules; en Figma son rojos (#BD1717 / #861010) | Aspecto del componente | Color de «Cancelar» |
| Separaciones de 12 y 81 px sin token | `$spacing-inline-medium` en la de 81; la de 12 queda en 16 | — |
| Accesibilidad interna de Bricks | — | `bds-empty-state` pinta un `h1` (con «Solución» activa hay dos); el logo de `bds-header` no tiene `alt`; `bds-avatar` pinta un botón sin nombre; `bds-icon-button` se anuncia con la ligadura («notifications», «keyboard_arrow_left»); `bds-tab` no tiene `role="tab"` ni `aria-selected` |

## Adaptación a móvil y tablet (propuesta)

Figma no tiene estas versiones. Se siguió la rejilla de Bricks (Fundamentos › Layout):

- **Tablet (768–1279):** sidenav contraído, botón de menú en el header, título a 24 px, pestañas en
  horizontal y campos en 2 columnas.
- **Móvil (< 768):** sidenav oculto que se abre como panel con overlay desde el botón de menú,
  avatar sin nombre, título a 20 px, una columna, márgenes de 16 px y botones a todo el ancho.

## Pendientes

- **Comportamiento sin definir:** «Cancelar», «Guardar», las notificaciones, la descarga de
  adjuntos, el enlace «Solicitudes AYU» y las opciones del sidenav (`url: '#'`).
- **Contenido de ejemplo:** usuario, valores, descripción Lorem ipsum, adjuntos «filename.doc»,
  «Ana Villavicencio» y los 10 iconos `home` del sidenav vienen así de Figma.
- **«Whatsapp»** se escribe como en el diseño; la marca es «WhatsApp».
- **Icono `expanded_area`** de la descripción: se pinta porque está en el diseño, pero en solo
  lectura no hace nada.
- **Contenido real de la pestaña «Solución»:** falta diseño.
- **Sidenav expandido en escritorio** (con su flecha): empuja el contenido aunque tenga
  `isOverlay`. Es un estado sin diseño y se acepta tal cual.
- **Tarjetas de adjuntos:** miden 82 px y no 80, porque el borde de CSS suma 2 px y en Figma va
  por dentro.
- **Code Connect:** propuesta de mapeos sin publicar (ver abajo).

## Code Connect pendiente

Mapeos que se resolvieron por nombre y podrían publicarse en Figma (no se han publicado):

| Nodo de Figma | Componente |
| --- | --- |
| Sidenav (instancia 11915:1925) | `bds-sidenav` |
| Icon Button I11915:1923;842:793;4:7276 | `bds-icon-button` |
| Badge (en I11915:1923;842:793;4:7275) | `bds-badge` |
| Avatar I11915:1923;3427:3076 | `bds-avatar` |
| Link I11915:1927;9:11084;1086:1349 | `bds-link` |

## Modelo y consumo de Claude

Modelo: Claude Opus 5.5 (`claude-opus-5-5`) en el orquestador y en los 4 agentes (heredan el de la
sesión). Medido en los registros de la sesión del 10/11/2026, de 05:10 a 13:05, cada llamada una vez.

| Quién | Llamadas | Entrada nueva | Reutilizado (caché) | Generados | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| figma-analyst | 12 | 140 551 | 1 121 528 | 35 420 | 1 297 499 |
| bricks-mapper | 88 | 429 808 | 16 533 611 | 110 461 | 17 073 880 |
| revisor · ronda 1 | 104 | 260 975 | 18 299 582 | 76 239 | 18 636 796 |
| revisor · ronda 2 | 102 | 464 739 | 19 371 887 | 69 382 | 19 906 008 |
| Orquestador · construcción y correcciones | 54 | 1 067 925 | 26 426 507 | 114 141 | 27 608 573 |
| Orquestador · ajustes (Section y avatar) | 23 | 39 207 | 13 987 834 | 14 789 | 14 041 830 |
| **Total** | **383** | **2 403 205** | **95 740 949** | **420 432** | **98 564 586** |

## Revisión

Dos rondas de `screen-reviewer` (2026-11-10).

- **Ronda 1: con cambios.** Bloqueante: el avatar mostraba una foto (relleno de imagen oculto en
  Figma) en lugar del icono `person`. Importantes: color de «Solicitud ABC123», posición del
  punto de notificación, nombre y peso de los adjuntos en dos líneas y hueco extra bajo la
  descripción. Todo corregido.
- **Ronda 2: con cambios.** Importantes: «Solicitudes AYU» y el nombre del avatar llevaban a la
  bienvenida. Corregido: ahora apuntan a `/pantallas` (decisión del POC). Menores: tokens del eje
  equivocado, corregidos. No se lanzó una tercera ronda (el flujo permite dos); las correcciones
  de la ronda 2 se comprobaron con build, tests y midiendo los enlaces en el navegador.

Quedan abiertos, como menores:

- Tarjetas de adjuntos 2 px más altas (el borde CSS va por fuera).
- `bds-sidenav` cambia a modo móvil a 768 px exactos y convive con el botón de menú entre 1025 y
  1279 px, porque usa otros breakpoints que la rejilla.


## Cambios posteriores

- **2026-11-10:** en Figma, el Section pasó a ser el nodo 11926:8439 y la flecha atrás un Icon Button (Code Connect: `bds-icon-button`). Se sustituyó el botón nativo, con 24 px de padding lateral y 16 px hasta el título. Comprobado: build, 15 tests y medidas en el navegador a 1440 px (botón 40 × 40 a 24 px del borde, fondo #F4F5F7, título a 16 px).
- **2026-11-10:** el avatar se veía como un óvalo por un fallo de `bds-avatar` 1.4.6. Se compuso con `bds-typography` y `bds-glyphs`; medido a 1440 px: círculo de 32 × 32, 8 px hasta el nombre, grupo derecho en x = 1130 como en Figma.
