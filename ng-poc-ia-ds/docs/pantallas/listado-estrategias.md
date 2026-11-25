# Listado de estrategias

- **Figma:** [Diseño | Uso de Bricks](https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?node-id=12004-2667)
  (frame `12004:2667`, escritorio 1280 × 960).
- **Ruta:** `/pantallas/listado-estrategias`, a pantalla completa (`layout: 'full'`).
- **Código:** `src/app/screens/listado-estrategias/`.
- **Generada:** 2026-11-17 con `/generate-screen`, sobre `@bricks/ng-components` 1.4.6.

## Decisiones

- **Pantalla completa (`layout: 'full'`):** El frame incluye header institucional y barra lateral de navegación (sidenav) de dashboard. Se registra en modo completo para preservar la estructura visual integral.
- **Marca Pacasmayo:** El diseño emplea los tokens de la marca Pacasmayo (color principal `#ED1C24`, familia tipográfica `Montserrat`, paleta interactiva `interactive1` e `interactive2`), coincidiendo con la marca activa del proyecto (`pacas.scss`).
- **Sidenav contraído:** El diseño de Figma presenta el menú lateral colapsado (ancho ~54 px) mostrando únicamente los iconos. Se enlaza `defaultCollapsed` en `true`.
- **Pestaña activa:** Se establece "Traslados" (`selectedIndex: 1`) como la pestaña seleccionada por defecto, reflejando el estado visual del frame de diseño.
- **Chips de filtro:** Se disponen como selector interactivo tipo píldora (`$border-radius-pill`), manteniendo "Estrategias" como opción activa con fondo interactivo azul (`$color-interactive2-medium`).
- **Acciones y botones secundarios:** Los botones de "Nuevo", "Exportar" y "Carga masiva" presentan en Figma contorno rojizo (`$color-interactive-medium`) y "Eliminar" contorno neutro (`$color-neutral-medium`). Se implementan como `bds-button variant="secondary"` aplicando variables de color correspondientes.
- **Tabla con componentes nativos de Bricks:** Se construyó sobre la familia `bds-table`, `bds-table-header`, `bds-table-body`, `bds-tr` y `bds-td`, integrando `bds-checkbox` para selección múltiple y unitaria.

## Componentes

| Instancia de Figma | Bricks | Origen del mapeo |
| --- | --- | --- |
| Header 12004:2668 | `bds-header` con logo descargado en SVG | Code Connect / catálogo |
| Icon Button de notificaciones | `bds-icon-button iconText="notifications" background="ghost"` | catálogo + zeroheight |
| Badge | `bds-badge type="notification" [active]="true"` | catálogo + zeroheight |
| Avatar + Usuario «Brian Silva» | `bds-typography` + círculo con `bds-glyphs name="person"` | catálogo + zeroheight |
| Sidenav 12004:2678 | `bds-sidenav variant="dashboard"` contraído con `navigationList` | Code Connect / catálogo |
| Título principal | `bds-typography variant="title_desktop_sm"` en `h1` | catálogo + zeroheight |
| Pestañas 12004:2681 | `bds-tabs direction="horizontal"` con `bds-tab-list` y `bds-tab` | catálogo + zeroheight |
| Chips de filtro 12004:2694 | Botones píldora con tokens Bricks (`$border-radius-pill`, `$color-interactive2-medium`) | catálogo + zeroheight |
| Input de búsqueda 12004:2701 | `bds-input-text label="Buscador" iconRight="search" size="lg"` | Code Connect / catálogo |
| Botón «Limpiar filtros» | `bds-button variant="secondary" size="medium"` | Code Connect / catálogo |
| Botones de acción (×4) | `bds-button variant="secondary" size="medium"` con tokens | Code Connect / catálogo |
| Título de sección de tabla | `bds-typography variant="subtitle_md"` en `h2` | catálogo + zeroheight |
| Tabla de datos 12004:2711 | `bds-table`, `bds-table-header`, `bds-table-body`, `bds-tr`, `bds-td` | catálogo |
| Checkboxes cabecera y filas | `bds-checkbox` | Code Connect / catálogo |
| Enlaces de CeCo | Enlace HTML `<a>` con `$color-interactive2-medium` | tokens de marca |
| Selector cantidad por página | `bds-input-select size="sm"` | Code Connect / catálogo |
| Paginación 12004:2823 | `bds-pagination-basic type="numeric"` | catálogo |

Asset en `public/images/listado-estrategias/`: `logo-pacasmayo.svg`.

## Huecos del Design System

| Hueco | Alternativa tomada | Qué se pierde |
| --- | --- | --- |
| `bds-button` variant secondary rojo | Clase con variable de color de token `$color-interactive-medium` | Variante nativa de Stencil sin CSS custom |
| `bds-chip` sin estado activo integrado | Botón píldora con tokens `$border-radius-pill` y `$color-interactive2-medium` | Control nativo con Stencil shadow DOM |
| Cabeceras ordenables de tabla | `bds-td` con slot flex + `bds-glyphs name="unfold_more"` | Propiedad nativa `sortable` en `bds-table` |

## Pendientes

- Métodos con lógica pendiente (`// Pendiente:`): búsqueda en backend, acciones Nuevo, Eliminar, Exportar, Carga masiva, enlace a detalle de CeCo y notificaciones.
- Carga dinámica de estrategias vía servicio HTTP (actualmente inicializado con las 6 filas del frame de Figma).

## Revisión

- **Compilación Angular:** `npx ng build` finaliza con código 0 y 0 advertencias/errores.
- **Estructura:** Standalone component con `NgComponentsLibraryModule`, SCSS basado 100% en tokens de `@bricks/style-dictionary`.
- **Fidelidad:** Orden, colores, jerarquía tipográfica, iconos Material y distribución de columnas idénticas al diseño en Figma.
