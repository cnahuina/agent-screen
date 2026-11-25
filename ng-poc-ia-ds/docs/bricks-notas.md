# Notas verificadas sobre Bricks

Comportamientos comprobados ejecutando la app que **no** se deducen del catálogo
(`docs/bricks-catalog.md`) ni de la documentación de zeroheight.

Añade una nota solo cuando lo hayas verificado tú mismo; indica la versión del paquete.
Si una nota deja de cumplirse tras actualizar Bricks, bórrala.

## Componentes (`@bricks/ng-components` 1.4.6)

- **La documentación va por detrás del paquete.** El ejemplo de instalación usa `<bds-input>`, que no
  existe; el componente es `<bds-input-text>`. Ante cualquier duda manda el catálogo.
- **Booleanos.** Desde la v1 no aceptan `prop="false"`. En Angular usa binding: `[inversed]="true"`,
  `[showButtonSecondary]="false"`.
- **`bds-hero` + `image`.** `tablet` y `desktop` son opcionales en el tipo `HeroImage`, pero el
  componente lanza `Cannot read properties of undefined (reading 'src')` y no pinta la imagen si
  faltan. Envía siempre `mobile`, `tablet` y `desktop`.
- **`bds-hero` sin imagen.** Con `[hasBackground]="false"` el texto ocupa la mitad izquierda y la
  derecha queda vacía: esa variante necesita `image`.
- **`bds-hero` titular.** Se trunca con puntos suspensivos a partir de la tercera línea (a 375 px
  caben unas 12 letras por línea). `text` solo se muestra con `variant="primary"`.
- **`bds-hero` padding lateral del contenido.** Sin fondo («texto + imagen»): 32 px (< 768),
  64 px (768–1279) y 80 px (≥ 1280). Con fondo: 32 px (< 768), 40 px (768–1279) y 118 px (≥ 1280).
- **`bds-hero` alturas fijas.** Sin fondo, `secondary` mide 768 px en móvil, 340 px en tablet y
  480 px en escritorio (`primary`: 808 / 438 / 617). En tablet el titular, el subtítulo y los dos
  botones no caben en 340 px y se desbordan por arriba y por abajo (medido a 768 px: 54 px por
  cada lado).
- **Márgenes de página.** El mixin `layout.page-gutter` sigue la rejilla de Bricks (Fundamentos ›
  Layout): 16 px en móvil, 40 px en tablet y 80 px en escritorio.
- **`bds-card`.** El host es `width: fit-content`: dentro de una rejilla cada tarjeta mide distinto
  según su texto. Dale `display: block; width: 100%` y `maxWidth="100%"` (por defecto `220px`).
  `bds-card-header` tiene 24 px de padding lateral y `bds-card-body` 32 px, así que lo que pongas en
  uno y otro no queda alineado.
- **`bds-header`.** A 360 px o menos oculta sus `bds-header-item` y muestra un icono de menú que solo
  emite `(pressMenu)`: el desplegable hay que construirlo (ver `layout/shell`).
- **`bds-header-item`.** No es un enlace ni recibe foco por sí mismo. Para navegar: `routerLink`,
  `role="link"` y `(keydown.enter)`; el resaltado se controla con `[isActive]`. Su área táctil es
  solo la línea de texto (19 px de alto).
- **`bds-glyphs`.** Iconos de Material con `type="material"`, `materialStyle="outlined"` y
  `size="sm" | "md" | "lg"` (o un número en px, p. ej. `size="20"`); `name` es el nombre del icono de
  Material Icons. El color se cambia con `--bds-glyphs-color`.
- **`bds-typography`: color.** Su `:host` redeclara `--bds-title-color`, `--bds-subtitle-color`,
  `--bds-label-color` y `--bds-body-color`: la variable hay que ponerla en el propio
  `bds-typography`, no en su padre (en el padre no hace nada). Dentro de un `h1` o con
  `display: block`, el contenedor añade su línea mínima: `line-height: 0` en él deja el alto exacto
  de la variante.
- **`bds-badge`.** Su host mide 8 × 19 y el punto se apoya en la línea base: con `position: absolute`
  sobre un icono, añade `display: flex` para que el punto quede arriba.
- **`bds-avatar`.** Con `type="icon"` el círculo sale como óvalo de 66 × 34 (32 px `content-box`
  + 16 px de padding lateral), sin `part` para corregirlo; con `text` convierte el nombre en un
  enlace con `target="_blank"`. Su `alt` es «no-image» y pinta un botón sin nombre accesible. Para el
  avatar de icono, compón `bds-typography variant="label_sm_medium_tight"` + un círculo de `$icon-lg`
  con `bds-glyphs name="person"` (ver `detalle-solicitud-ayu`).
- **`bds-button` `variant="secondary"`.** Borde y texto en `interactive2` (azul) en Pacasmayo; no hay
  variante con el borde rojo que a veces aparece en Figma.
- **`bds-empty-state`.** Trae su propia ilustración según `variant` (`empty` | `error`); no admite
  contenido proyectado. Su titular es un `h1` dentro del shadow DOM: en una página que ya tiene `h1`,
  quedan dos.
- **`bds-tabs` vertical.** Cada `bds-tab` tiene `flex: 1` y la lista mide el 100 % del alto: si
  `bds-tabs` es alto, las pestañas se estiran (371 px cada una en vez de 54). Dale
  `align-self: flex-start` a `bds-tab-list`. No emite eventos al cambiar de pestaña, `iconText` solo
  admite `home`, `group`, `abc`, `star_rate` y `none`, y el panel trae padding 16/16/16/24.
- **`bds-sidenav` `variant="dashboard"`.** No tiene slots: las opciones van en `navigationList` y cada
  grupo se separa con un divisor. Decide el modo con su propio `matchMedia` (< 768 oculto, se abre
  con `toggleMobile()` como panel de 280 px con overlay; 768–1024 contraído sin flecha; > 1024 con
  flecha). Contraído oculta el copyright; los ítems no emiten eventos ni navegan.
- **`bds-button` `width`.** Solo se aplica si es una cadena (`width="160"`, `width="full"`);
  `[width]="160"` no hace nada. El host es `fit-content`: con `width="full"` hace falta además
  `width: 100%` en el host.
- **Code Connect de Bricks.** Los snippets usan nombres de props antiguos: Button y Tag `type` →
  `variant`, Tabs `position` → `direction`, Breadcrumb `type=with-icon` → `[icon]="true"`, Divider
  `type` → `variant`. Comprueba siempre con el catálogo.
- **Tipografía secundaria.** En el archivo de Figma de Pacasmayo la variable `font-family-secondary`
  vale Poppins, pero el paquete y zeroheight fijan Montserrat para pacas: manda el paquete.

## Tokens (`@bricks/style-dictionary` 0.2.5)

- El set de zeroheight «Pacasmayo Foundations» (id 10361) y el paquete SCSS no coinciden del todo.
  El paquete es lo que compila; el set es lo documentado:
  - `$line-height-medium` vale 120 % en el paquete; en el set ese valor se llama `font.line-height.tight`.
  - `$spacing-inset-xsmall` (12 px) existe en el paquete pero no en el set: evítalo.
  - Los `$breakpoint-*` solo existen en el paquete.
  - Mismo token, otro nombre: `$spacing-inline-quark` (paquete) es `spacing.inline.quarck` en el set;
    `$opacity-04` (paquete, 0.4) es `opacity.level 2` (40) en el set; `$icon-sm/md/lg` (paquete) son
    `size.icon.*` en el set; `$color-interactive-*` (paquete) es `color.interactive1.*` en el set.
    Compilan y valen lo mismo; `suggest-tokens` los marca como inexistentes.
  - Las alturas de línea en px del set (`font.line-height.large`…) no existen en el paquete, que
    solo tiene porcentajes (`tight` 100 %, `medium` 120 %, `distant` 150 %).

## Compilación

- `angular.json` necesita `"loader": { ".map": "empty" }`; sin eso esbuild falla con
  «No loader is configured for ".map" files» al empaquetar la librería Stencil.
- Sass 1.85 marca `@import` como obsoleto y avisa si hay declaraciones después de un `@include`
  que contiene reglas anidadas: pon el `@include layout.page-gutter` al final del bloque.

## Verificación en el navegador

- **Panel del navegador oculto.** Si `tabs_context` dice que el panel está oculto,
  `requestAnimationFrame` no corre, las capturas dan timeout y los componentes de Bricks no reflejan
  cambios de props posteriores al primer render (Stencil re-renderiza con rAF). No es un fallo de la
  app. Para probar así: recarga y, como primera instrucción, ejecuta
  `window.requestAnimationFrame = cb => setTimeout(() => cb(performance.now()), 16)`.
- **Cambios de ancho con el panel oculto.** Los eventos `change` de `matchMedia` tampoco se disparan
  (se evalúan en el paso de pintado). Tras `resize_window`, vuelve a navegar a la URL para que la
  página arranque con el ancho nuevo; si no, `injectDevice()` y `bds-sidenav` siguen con el anterior.
- **Animaciones con el panel oculto.** Las transiciones CSS no avanzan: antes de medir, termínalas
  con `el.getAnimations().forEach(a => a.finish())` (dentro del shadow root si hace falta).
- **Repintado atascado.** Aun con el parche de rAF, un componente puede quedarse sin repintar tras
  la carga (visto con `bds-sidenav`: `mobileOpen` cambiaba y la clase del host no). Cambiar
  cualquier prop suya desde fuera lo desbloquea; después funcionó con normalidad.
- **Recarga en vivo.** El WebSocket de Vite falla dentro del panel: vuelve a navegar a la URL después
  de cada cambio. El error `WebSocket connection to 'ws://localhost:4210/' failed` es ese y se ignora.
- **Expresiones de instanciación.** `viewChild('x', { read: ElementRef<T> })` compila con `ng build`,
  pero la recarga en caliente de componentes falla con «ElementRef is not defined». Usa
  `viewChild('x', { read: ElementRef })` y tipa el elemento al usarlo.
- **Cambios en `angular.json`.** Un `ng serve` en marcha no los toma: hay que reiniciarlo.

## bds-modal (1.4.6)

- No limita el alto: si el contenido es más alto que la ventana, se sale por abajo. El contenido
  tiene que desplazarse por dentro (`max-block-size: calc(100dvh - 136px); overflow-y: auto`).
- No cierra con Escape ni al pulsar el fondo; solo con su botón de cerrar, que emite `(close)` y
  pone `open = false` por dentro. Escape hay que añadirlo desde la página.
- `maxWidthDesktop` / `maxWidthMobile` se copian a una variable CSS, así que aceptan `calc()`. El
  cambio entre ambos se decide a 768 px (`max-width: 768px`, incluido).
- Pinta su overlay en el ciclo de Stencil, después que Angular: para enfocar algo dentro al abrir
  hay que esperar un momento (`setTimeout`), `afterNextRender` llega antes de que sea visible.
- El contenido proyectado se ajusta a su ancho (overlay en flex): dale un ancho explícito al hijo
  y, si es un grid, `grid-template-columns: minmax(0, 1fr)` para que no lo ensanche su contenido.

## Verificado en `nuevo-registro-programacion` (1.4.6)

- **`bds-sidenav` arranca contraído.** A 1440 px y con `[defaultCollapsed]="false"` el componente sale
  con `sidenav--collapse` (72 px). Solo respeta la prop si cambia después de que Stencil lo haya
  cargado: se enlaza a una señal que parte en `true` y pasa a `false` tras
  `customElements.whenDefined('bds-sidenav')` + `componentOnReady()`. Con un `setTimeout(0)` no basta.
- **`bds-switch`: `textLeft` / `textRight`.** Con `[checked]="true"` el texto que se ve a la izquierda
  es `textLeft`: para que salga «No [switch] Sí» se pasa `textLeft="Sí" textRight="No"`.
- **`bds-alert`.** Su contenedor interno mide 356 px fijos (min y max): no llena su host. Hay que
  pasar `[showalert]="true"`; el icono de cerrar no recibe foco con el teclado.
- **`bds-icon-button`.** Sin `aria-label` se anuncia con la ligadura del icono («menu»).
