# Nuevo registro de programación

- **Figma:** [Diseño | Uso de Bricks](https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?node-id=3508-11271)
  (frame `3508:11271`, escritorio 1440 × 1118).
- **Ruta:** `/pantallas/nuevo-registro-programacion`, a pantalla completa (`layout: 'full'`).
- **Código:** `src/app/screens/nuevo-registro-programacion/`.
- **Generada:** 2026-11-10 con `/generate-screen`, sobre `@bricks/ng-components` 1.4.6.

## Decisiones

- **Pantalla completa:** el frame trae header y sidenav de dashboard. Se tomó la decisión de la
  pantalla de referencia sin preguntar de nuevo; cambiarla es una línea del registro.
- **Marca Pacasmayo:** Figma usa la paleta «generic» (botón azul `#0066ff`); el paquete compila `pacas`,
  así que el botón sale rojo y los neutros y el aviso cambian de tono.
- **Márgenes:** el cuerpo lleva 40 px laterales (marco del dashboard), no `layout.page-gutter`.
- **Opciones de «Producto»:** de relleno («Cemento a granel», «Cemento en bolsa»); el diseño no trae ninguna.
- **Textos del diseño conservados:** «Recueda» (errata), «Label», «Placeholder text», «Helper text».
- **Switch:** se pasa `textLeft="Sí" textRight="No"` porque con `checked` el componente invierte el orden y así
  se ve «No / Sí» como en Figma.
- **Sidenav:** se enlaza `defaultCollapsed` a una señal que cambia tras el primer render (ver `docs/bricks-notas.md`).

## Componentes

| Instancia de Figma | Bricks | Origen del mapeo |
| --- | --- | --- |
| Header 3508:11272 | `bds-header` con el logo en `url` | Code Connect |
| Icon Button de notificaciones | `bds-icon-button iconText="notifications" background="ghost"` | catálogo + zeroheight |
| Badge | `bds-badge type="notification" [active]="true"` | catálogo + zeroheight |
| Avatar + Link «Ana Villavicencio» | `bds-typography` + círculo con `bds-glyphs name="person"` | sin Code Connect; `bds-avatar` descartado |
| Divider vertical del header | borde CSS con tokens | sin equivalente |
| Sidenav 3508:11273 | `bds-sidenav variant="dashboard"` con `navigationList` | Code Connect (snippet roto, API del catálogo) |
| Título y párrafo | `bds-typography` (`title_desktop_sm`, `body_md_medium`) en `h1` y `p` | catálogo + zeroheight |
| Divider 3513:45185 | `bds-divider variant="basic"` | Code Connect |
| Date Picker «Nacimiento» | `bds-date-picker size="md"` | sin Code Connect: catálogo + zeroheight |
| Input Select «Producto» | `bds-input-select size="lg"` | Code Connect |
| Input Text ×3 | `bds-input-text size="lg"` | Code Connect |
| Switch | `bds-switch size="medium"` + etiqueta con `bds-typography` | Code Connect |
| Text Area | `bds-textarea` (`maxlength` 180, `row` 7) | Code Connect |
| Alert | `bds-alert type="warning" [showalert]="true" [close]="true"` | Code Connect (snippet con `[object Object]`, API del catálogo) |
| Button «Siguiente» | `bds-button variant="primary" size="large"` | Code Connect |

Asset en `public/images/nuevo-registro-programacion/`: logo Pacas Pro. El resto de iconos los pintan los
componentes de Bricks.

## Huecos del Design System

| Hueco | Alternativa tomada | Qué se pierde |
| --- | --- | --- |
| Paleta del diseño (generic) distinta de la de `pacas` | Se acepta el tema del proyecto | Botón azul, tonos exactos |
| Párrafo `#586782` sin token | `$color-neutral-dark` | El tono azulado |
| Iconos `gl_document` y `gl_truck` | `description` y `local_shipping`; salen rellenos | Pictogramas y estilo outlined |
| `copyright` es una sola cadena | Texto unido; el salto depende del ancho | El salto forzado tras «proyecto.» |
| `bds-switch` sin label | `bds-typography` + `aria-labelledby` | Asociación nativa |
| Anchos fijos (896, 872, 266, 436, 387, 148) sin tokens | Rejilla por proporciones | Anchos exactos; el párrafo parte en otro punto |
| `bds-textarea` solo tiene `row` | `row` 7 | Altura exacta de 192 y mínimos |
| `bds-alert` mide 356 px fijos | Aspecto del componente | Ancho completo del diseño (934 px) |
| `bds-sidenav` arranca contraído y no admite iconos `gl_*` | Se fuerza expandido tras el primer render | Medida de 276 px (da 280) |
| `bds-header` mide 72 px | Aspecto del componente | 8 px frente a Figma |

## Pendientes

- Acciones sin definir (métodos vacíos con `// Pendiente:`): «Siguiente», notificaciones y «Configuración».
- Opciones de «Producto» de relleno.
- Icono de cerrar de `bds-alert` no accesible por teclado; `bds-icon-button` se anuncia con su ligadura
  (se añadió `aria-label` en el host: el revisor no comprobó si llega al botón interno).
- Adaptación a móvil y tablet: propuesta del flujo (Figma solo tiene escritorio); 768 px no se comprobó.
- Teclado: solo se inspeccionó por roles y `tabindex`.
- Segunda revisión no lanzada: los hallazgos importantes se corrigieron y se comprobaron a mano.
- Code Connect propuesto (sin publicar): Date Picker → `bds-date-picker`, Icon Button → `bds-icon-button`,
  Badge → `bds-badge`.

## Revisión

Ronda 1 del `screen-reviewer`: «cambios necesarios». Build y 32 tests en verde. Hallazgos importantes y su
estado tras corregir:

| Hallazgo | Estado |
| --- | --- |
| Carpeta temporal `public/images/_figma/3508-11271` | Eliminada |
| Switch con «Sí / No» invertido | Corregido y comprobado en el navegador |
| Sidenav contraído a 1440 px | Corregido y comprobado (280 px) |
| Input «Volumen» demasiado ancho | Corregido con rejilla proporcional (387 / 148); medida final no contrastada con Figma |
| `aria-label` en los icon buttons (menor) | Añadido; sin comprobar que llegue al botón interno |

Veredicto: no aprobada por una segunda revisión; lo abierto está listado en Pendientes.

## Consumo de Claude (hasta la revisión)

| Quién | Modelo | Llamadas | Herramientas | Min | Entrada nueva | Reutilizado | Generados | Total |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| figma-analyst | claude-sonnet-5-5 | 7 | 11 | 1.5 | 110,497 | 462,713 | 10,145 | 583,355 |
| bricks-mapper | claude-opus-5-5 | 17 | 24 | 3.5 | 150,170 | 1,659,406 | 21,140 | 1,830,716 |
| screen-reviewer | claude-sonnet-5-5 | 18 | 35 | 2.3 | 126,604 | 1,795,280 | 11,775 | 1,933,659 |
| orquestador | claude-sonnet-5-5 | 37 | 49 | 13.7 | 84,472 | 5,014,173 | 29,451 | 5,128,096 |
| **Total** | | **79** | | | **471,743** | **8,931,572** | **72,511** | **9,475,826** |
