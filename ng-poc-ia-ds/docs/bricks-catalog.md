# Catálogo de componentes Bricks

Generado con `npm run bricks:catalog` a partir de `@bricks/ng-components@1.4.6` y `@bricks/stencil-library@1.4.6`. **No editar a mano.**

Es la fuente de verdad de selectores, props, eventos y slots. Para consultar solo lo necesario:

- `node tools/bricks-catalog.mjs show bds-hero bds-card`
- `node tools/bricks-catalog.mjs find input`

Todos los componentes aceptan `theme` (`BricksBrands` = `'pacasmayo' | 'ayu' | 'isicom' | 'satelite' | 'cantera' | 'digou' | 'pentagono' | 'makers-spring' | 'generic' | 'construyex' | 'construyep' | 'makers-summer' | 'bilder' | 'sig360' | 'mantis' | 'mezcla'`); si se omite usan el tema activo.

## Índice (135 componentes)

| Componente | Props | Eventos | Slots | Formularios |
| --- | --- | --- | --- | --- |
| `bds-accordion` | 6 | 0 | default | — |
| `bds-alert` | 11 | 1 | — | — |
| `bds-arrow-back` | 6 | 1 | — | — |
| `bds-avatar` | 10 | 0 | — | — |
| `bds-badge` | 6 | 0 | — | — |
| `bds-bottom-sheet` | 7 | 2 | default | — |
| `bds-breadcrumbs` | 5 | 0 | — | — |
| `bds-button` | 12 | 0 | — | — |
| `bds-buy-card` | 18 | 3 | — | — |
| `bds-calendar` | 11 | 1 | — | — |
| `bds-card` | 4 | 0 | default | — |
| `bds-card-actionable` | 2 | 0 | default | — |
| `bds-card-body` | 0 | 0 | default | — |
| `bds-card-footer` | 0 | 0 | default | — |
| `bds-card-header` | 0 | 0 | default | — |
| `bds-card-pricing` | 15 | 0 | — | — |
| `bds-carousel` | 25 | 2 | default | — |
| `bds-carousel-app` | 13 | 0 | — | — |
| `bds-checkbox` | 9 | 1 | default | sí |
| `bds-checkbox-card` | 12 | 1 | — | — |
| `bds-chip` | 8 | 1 | — | — |
| `bds-col` | 4 | 0 | default | — |
| `bds-contextual-menu` | 5 | 1 | — | — |
| `bds-contextual-menu-divider` | 0 | 0 | — | — |
| `bds-contextual-menu-item` | 2 | 0 | — | — |
| `bds-counter` | 9 | 2 | — | sí |
| `bds-custom-calendar` | 4 | 1 | — | — |
| `bds-custom-date-picker` | 9 | 1 | — | — |
| `bds-date-picker` | 16 | 1 | — | sí |
| `bds-date-range-picker` | 10 | 1 | — | sí |
| `bds-divider` | 3 | 0 | — | — |
| `bds-dots` | 6 | 1 | — | — |
| `bds-empty-state` | 10 | 2 | — | — |
| `bds-fab` | 5 | 0 | — | — |
| `bds-file-uploader` | 25 | 5 | — | — |
| `bds-fill-bar` | 9 | 1 | — | — |
| `bds-fill-range-bar` | 9 | 1 | — | — |
| `bds-filters` | 4 | 1 | — | — |
| `bds-footer` | 7 | 0 | columns | — |
| `bds-glyphs` | 5 | 0 | — | — |
| `bds-grid` | 0 | 0 | default | — |
| `bds-header` | 5 | 3 | default | — |
| `bds-header-content` | 0 | 0 | default | — |
| `bds-header-item` | 2 | 3 | default | — |
| `bds-hero` | 13 | 2 | default | — |
| `bds-icon` | 2 | 0 | — | — |
| `bds-icon-button` | 8 | 0 | default | — |
| `bds-illustration` | 2 | 0 | — | — |
| `bds-input-chat` | 7 | 2 | — | — |
| `bds-input-filter` | 8 | 1 | — | sí |
| `bds-input-filter-simple` | 9 | 1 | — | — |
| `bds-input-number` | 21 | 2 | error-icon, error-message | sí |
| `bds-input-password` | 11 | 2 | — | sí |
| `bds-input-phone` | 15 | 3 | — | sí |
| `bds-input-search` | 11 | 3 | — | sí |
| `bds-input-search-checklist` | 10 | 1 | — | — |
| `bds-input-select` | 17 | 1 | — | sí |
| `bds-input-text` | 16 | 4 | — | sí |
| `bds-layout` | 1 | 0 | default, header, sidebar | — |
| `bds-link` | 14 | 0 | icon-left, icon-right | — |
| `bds-list` | 3 | 0 | default | — |
| `bds-list-check` | 2 | 1 | — | — |
| `bds-list-item` | 6 | 0 | — | — |
| `bds-list-menu` | 6 | 1 | default, topbar | — |
| `bds-list-menu-item-app` | 12 | 1 | — | — |
| `bds-loader-bar` | 7 | 0 | — | — |
| `bds-loader-circle` | 4 | 0 | — | — |
| `bds-logo` | 5 | 0 | — | — |
| `bds-map` | 13 | 0 | provider | — |
| `bds-menu` | 5 | 0 | — | — |
| `bds-modal` | 10 | 3 | default | — |
| `bds-module-search-list` | 13 | 3 | — | — |
| `bds-nav-collapse` | 6 | 1 | default | — |
| `bds-nav-collapse-group` | 0 | 0 | default | — |
| `bds-navbar` | 7 | 0 | default | — |
| `bds-navbar-item` | 7 | 1 | — | — |
| `bds-notification-menu` | 4 | 1 | — | — |
| `bds-notification-menu-item` | 4 | 0 | — | — |
| `bds-option` | 4 | 1 | — | — |
| `bds-option-menu` | 4 | 2 | — | — |
| `bds-pagination-advanced` | 10 | 6 | — | — |
| `bds-pagination-basic` | 11 | 5 | — | — |
| `bds-pricing-table` | 11 | 0 | — | — |
| `bds-progress-bar` | 6 | 0 | — | — |
| `bds-radio` | 6 | 0 | — | — |
| `bds-radio-button` | 3 | 1 | — | — |
| `bds-radio-card` | 13 | 1 | — | — |
| `bds-radio-group` | 8 | 1 | — | sí |
| `bds-rating` | 13 | 1 | — | sí |
| `bds-row` | 0 | 0 | default | — |
| `bds-scroll` | 6 | 0 | — | — |
| `bds-sidenav` | 16 | 1 | — | — |
| `bds-sidenav-body` | 0 | 0 | default | — |
| `bds-sidenav-divider` | 0 | 0 | — | — |
| `bds-sidenav-footer` | 3 | 1 | — | — |
| `bds-sidenav-item` | 3 | 1 | — | — |
| `bds-skeleton` | 2 | 0 | — | — |
| `bds-slider` | 9 | 1 | — | sí |
| `bds-slider-range` | 13 | 1 | — | — |
| `bds-snackbar` | 6 | 0 | — | — |
| `bds-spinner` | 3 | 0 | — | — |
| `bds-splash` | 6 | 0 | illustration, logo | — |
| `bds-stats` | 7 | 1 | — | — |
| `bds-step` | 6 | 0 | — | — |
| `bds-step-list` | 0 | 0 | default | — |
| `bds-step-panel` | 2 | 0 | default | — |
| `bds-stepper` | 6 | 0 | default | — |
| `bds-sticky-notification` | 11 | 1 | — | — |
| `bds-switch` | 8 | 1 | — | sí |
| `bds-tab` | 3 | 0 | — | — |
| `bds-tab-list` | 1 | 0 | default | — |
| `bds-tab-panel` | 0 | 0 | default | — |
| `bds-table` | 4 | 0 | default | — |
| `bds-table-body` | 0 | 0 | default | — |
| `bds-table-header` | 0 | 0 | default | — |
| `bds-tabs` | 4 | 0 | default | — |
| `bds-tag` | 3 | 0 | — | — |
| `bds-td` | 0 | 0 | default | — |
| `bds-text-button` | 5 | 0 | — | — |
| `bds-textarea` | 12 | 2 | — | sí |
| `bds-time-picker` | 16 | 1 | — | — |
| `bds-timeline-route` | 16 | 0 | — | — |
| `bds-toggle-button-group` | 6 | 1 | — | — |
| `bds-toggle-icon` | 9 | 1 | — | — |
| `bds-tooltip` | 4 | 0 | default | — |
| `bds-tooltip-content` | 0 | 0 | default | — |
| `bds-tooltip-trigger` | 0 | 0 | default | — |
| `bds-topbar-app` | 11 | 4 | logo | — |
| `bds-tr` | 0 | 0 | default | — |
| `bds-treeview` | 3 | 0 | — | — |
| `bds-treeview-item` | 7 | 1 | — | — |
| `bds-typography` | 3 | 0 | default | — |
| `bds-upload` | 7 | 2 | — | — |
| `bds-upload-multiple` | 17 | 3 | — | — |
| `bds-website-vertical-navbar` | 9 | 4 | — | — |

## Componentes

### bds-accordion

- Angular: proxy `BdsAccordion` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | — |  |
| `nameIcon` | `string` | `'directions_car'` |  |
| `showIcon` | `boolean` | — |  |
| `size` | `'small' \| 'medium'` | `'medium'` |  |
| `text` | `string` | — |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) | Tema de la marca. |

### bds-alert

- Angular: proxy `BdsAlert` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(closeAlert)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `actionHandler` | `() => void` | — |  |
| `close` | `boolean` | `true` |  |
| `description` | `string` | `''` |  |
| `duration` | `number` | `5` |  |
| `float` | `string` | `''` |  |
| `headline` | `string` | `''` |  |
| `loading` | `boolean` | `false` |  |
| `showalert` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'critical' \| 'warning' \| 'success' \| 'informative' \| 'extra'` | `"success"` |  |
| `zindex` | `string` | `"1000"` |  |

### bds-arrow-back

- Angular: proxy `BdsArrowBack` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(backClick)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `accessibleLabel` | `string` | `'Volver'` | `aria-label` del botón (accesibilidad cuando no hay texto visible). |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` | Superficie inversa (foreground claro; fill → fondo neutro oscuro). |
| `text` | `string` | `'Back'` | Texto de la cabecera (p. ej. “Back”). Vacío ⇒ solo ícono. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `transparent` | `boolean` | `false` | Fondo sólido (fill) vs transparente. |

### bds-avatar

- Angular: proxy `BdsAvatar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `avatar` | `string` | `""` |  |
| `href` | `string` | `""` |  |
| `inversed` | `boolean` | `false` |  |
| `short` | `string` | `""` |  |
| `size` | `'xlarge' \| 'large' \| 'medium' \| 'small'` | `'xlarge'` |  |
| `text` | `string` | `""` |  |
| `textOnly` | `boolean` | `false` |  |
| `textPosition` | `'left' \| 'right'` | `"left"` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'short' \| 'icon' \| 'avatar'` | `'short'` |  |

### bds-badge

- Angular: proxy `BdsBadge` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` |  |
| `number` | `number` | `0` |  |
| `size` | `'small' \| 'medium' \| 'large' \| 'xlarge' \| '2xlarge'` | `'xlarge'` |  |
| `status` | `'default' \| 'available' \| 'busy' \| 'offline' \| 'away'` | `'default'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'notification' \| 'status'` | `'status'` |  |

### bds-bottom-sheet

- Angular: proxy `BdsBottomSheet` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: `(bdsClose)` → `void`; `(bdsOpen)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `closeOnOverlayClick` | `boolean` | `true` | Cierra al pulsar el overlay. |
| `headerTitle` | `string` | `''` | Título en cabecera (estado abierto). |
| `maxContentHeight` | `string` | `'600px'` | Altura máxima del panel de contenido (p. ej. `600px`). |
| `open` | `boolean` | `false` | Cuando es `true`, muestra overlay y panel con cabecera activa y slot. |
| `showDragHandle` | `boolean` | `true` |  |
| `showHeader` | `boolean` | `true` |  |
| `triggerLabel` | `string` | `'Trigger text'` | Texto del trigger (estado colapsado); color por marca (Pacasmayo/Construyex → interactive2, Mantis → interactive1-dark, resto → interactive1-medium). |

### bds-breadcrumbs

- Angular: proxy `BdsBreadcrumbs` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `icon` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `items` | `{ page: string; href: string }[] \| string` | `[]` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tooltipPosition` | `'top' \| 'bottom'` | `'top'` |  |

### bds-button

- Angular: proxy `BdsButton` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `icon` | `boolean` | `false` |  |
| `iconText` | `string` | `'keyboard_arrow_right'` |  |
| `inversed` | `boolean` | `false` |  |
| `loading` | `boolean` | `false` |  |
| `position` | `'left' \| 'right'` | `'right'` |  |
| `size` | `'xs' \| 'small' \| 'medium' \| 'large'` | `'medium'` |  |
| `text` | `string` | `"Button"` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'button' \| 'submit' \| 'file'` | `'button'` |  |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'skeleton'` | `'primary'` |  |
| `width` | `number \| string` | `0` |  |

### bds-buy-card

- Angular: proxy `BdsBuyCard` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(closeClick)` → `void`; `(quantityChange)` → `number`; `(quantityRemove)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `currencyPrefix` | `string` | `'S/'` | Prefijo de moneda |
| `detail1` | `string` | `'Details'` | Primer detalle del ítem |
| `detail2` | `string` | `'Details'` | Segundo detalle del ítem (separado por punto) |
| `extraDetail` | `string` | `'Extra detail'` | Detalle extra opcional |
| `imgAlt` | `string` | `''` | Texto alternativo de la imagen |
| `imgSrc` | `string` | `''` | URL de la imagen del producto (solo aplica cuando type="with-img") |
| `itemName` | `string` | `'Name item'` | Nombre del producto o ítem |
| `maxQuantity` | `number` | `9999` | Cantidad máxima del contador |
| `minQuantity` | `number` | `1` | Cantidad mínima del contador |
| `previousPrice` | `string` | `'00.00'` | Precio anterior del ítem (tachado) |
| `price` | `string` | `'00.00'` | Precio actual del ítem |
| `quantity` | `number` | `1` | Cantidad inicial del contador |
| `showClose` | `boolean` | `true` | Muestra el botón de cierre |
| `showExtraDetail` | `boolean` | `true` | Muestra el detalle extra |
| `showPreviousPrice` | `boolean` | `true` | Muestra el precio anterior |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'default' \| 'with-img'` | `'default'` | Variante del componente: sin imagen (default) o con imagen del producto (with-img) |
| `width` | `string` | `''` | Ancho del card (valor CSS: `100%`, `328px`, `min(100%, 400px)`, etc.). Si está vacío, el host usa `width: 100%` y se adapta al contenedor. |

### bds-calendar

- Angular: proxy `BdsCalendar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeDate)` → `Date`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `calendarDate` | `string` | `''` | Fecha inicial/por defecto con la que arranca el calendario, en formato ISO (yyyy-mm-dd). El calendario se abre navegado a ese mes/año y con ese día marcado como seleccionado. |
| `defaultMode` | `'year' \| 'month' \| 'day'` | `'day'` |  |
| `defaultYear` | `number` | `new Date().getFullYear()` |  |
| `inversed` | `boolean` | `false` |  |
| `isVisible` | `boolean` | `false` |  |
| `maxDate` | `Date` | `null` |  |
| `minDate` | `Date` | `null` |  |
| `rangeEndDate` | `Date` | `null` |  |
| `rangeStartDate` | `Date` | `null` |  |
| `startWithDefaultYear` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-card

- Angular: proxy `BdsCard` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `maxWidth` | `string` | `'220px'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'default' \| 'actionable'` | `'default'` |  |
| `width` | `string \| number` | `'100%'` |  |

### bds-card-actionable

- Angular: proxy `BdsCardActionable` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `maxWidth` | `string` | `'220px'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-card-body

- Angular: proxy `BdsCardBody` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-card-footer

- Angular: proxy `BdsCardFooter` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-card-header

- Angular: proxy `BdsCardHeader` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-card-pricing

- Angular: proxy `BdsCardPricing` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `amount` | `string` | `'00.00'` | Monto principal del plan. Ejemplo: "00.00". |
| `currencyPrefix` | `string` | `'S/'` | Prefijo de moneda. Ejemplo: "S/". |
| `current` | `boolean` | `false` | Indica si el plan corresponde al plan actual. Cuando es actual, el botón principal se muestra deshabilitado. |
| `description` | `string` | `'Plan description'` | Descripción del plan. |
| `discountLabel` | `string` | `'0% dscto.'` | Texto de la etiqueta de descuento. Ejemplo: "0% dscto.". |
| `inverse` | `boolean` | `false` | Variante inversa (dark). |
| `linkLabel` | `string` | `'Ver más información'` | Texto del enlace secundario. |
| `namePlan` | `string` | `'Name plan'` | Nombre del plan. |
| `pastAmount` | `string` | `'Antes S/ 00.00'` | Texto del monto anterior. Ejemplo: "Antes S/ 00.00". |
| `planDetail` | `string` | `'Plan detail'` | Descripción breve del plan. |
| `primaryLabel` | `string` | `'Obtener plan'` | Texto del botón principal. Cuando `current` es true se mostrará "Plan actual" ignorando este valor. |
| `showDescription` | `boolean` | `true` | Muestra u oculta la descripción del plan. |
| `showDiscount` | `boolean` | `true` | Muestra u oculta la etiqueta de descuento. |
| `showPastAmount` | `boolean` | `true` | Muestra u oculta el monto anterior. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) | Tema de la marca. |

### bds-carousel

- Angular: proxy `BdsCarousel` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: `(bdsButtonClick)` → `void`; `(carouselChange)` → `number`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `arrowsSeparated` | `boolean` | `false` |  |
| `autoPlay` | `boolean` | `false` |  |
| `buttonIcon` | `string` | `''` | Nombre del ícono (Material Icons) a la derecha del texto del botón, o vacío para no mostrar ícono. |
| `buttonSize` | `'xs' \| 'small' \| 'medium' \| 'large'` | `'large'` |  |
| `buttonText` | `string` | `'Ver más'` |  |
| `buttonType` | `'primary' \| 'secondary' \| 'tertiary' \| 'skeleton'` | `'primary'` | Variante visual del botón (mapea a `variant` de bds-button). |
| `carouselTitle` | `string` | `''` |  |
| `dotsVariant` | `'instagram' \| 'default'` | `'default'` |  |
| `dynamicHeight` | `boolean` | `false` |  |
| `editSubTitle` | `string` | `''` | Subtítulo sobre la imagen (variante `hero`). Figma: "Edit Subtitle". |
| `editTitle` | `string` | `''` | Título sobre la imagen (variante `hero`). Figma: "Edit Title". |
| `fluid` | `boolean` | `false` |  |
| `infinite` | `boolean` | `false` |  |
| `initialSlide` | `number` | `0` |  |
| `interval` | `number` | `3000` |  |
| `inversed` | `boolean` | `false` |  |
| `showArrows` | `boolean` | `true` |  |
| `showButton` | `boolean` | `false` | Muestra el botón sobre la imagen (variante `hero`). Figma: "Show Button". |
| `showDots` | `boolean` | `true` |  |
| `showSubTitle` | `boolean` | `true` |  |
| `showTitle` | `boolean` | `true` |  |
| `slidesPerView` | `number` | `3` |  |
| `swipeMode` | `'none' \| 'snap' \| 'drag'` | `'none'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'hero' \| 'slides'` | `'hero'` |  |

### bds-carousel-app

- Angular: proxy `BdsCarouselApp` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `appType` | `CarouselAppType` | `'products'` |  |
| `autoplay` | `boolean` | `false` | Si es true, avanza automáticamente entre slides (requiere al menos 2 slides). |
| `autoplayIntervalMs` | `number` | `5000` | Intervalo de autoplay en ms (por defecto 5s). |
| `carouselTitle` | `string` | `'Carousel App title'` |  |
| `linkHref` | `string` | `'#'` |  |
| `linkRel` | `string` | `''` |  |
| `linkTarget` | `string` | `''` |  |
| `linkText` | `string` | `'Text link'` |  |
| `showLink` | `boolean` | `true` |  |
| `showSlideIndicators` | `boolean` | `true` |  |
| `showTitle` | `boolean` | `true` |  |
| `slidesJson` | `string` | `''` | JSON: `[{ "src": "https://...", "alt": "..." }, ...]`. Si no está vacío, el carrusel renderiza estas imágenes y el slot se ignora (útil para QA y datos dinámicos). |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `CarouselAppType` = `'products' | 'slides' | 'full-width'`

### bds-checkbox

- Angular: proxy `BdsCheckbox` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: sí, `BooleanValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeChecked)` → `{ value: string; checked: boolean }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` |  |
| `customContent` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `boolean` | `false` |  |
| `indeterminate` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

### bds-checkbox-card

- Angular: proxy `BdsCheckboxCard` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeCardChecked)` → `{ index: number, value: string, checked: boolean }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` |  |
| `content` | `string` | `''` |  |
| `disabled` | `boolean` | `false` |  |
| `index` | `number` | `0` |  |
| `inversedCard` | `boolean` | `false` |  |
| `isvertical` | `boolean` | `false` |  |
| `size` | `'small' \| 'large'` | `'small'` |  |
| `src` | `string` | `''` |  |
| `text` | `string` | `'Title'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `""` |  |
| `variant` | `'image' \| 'svg' \| 'icon'` | `'image'` |  |

### bds-chip

- Angular: proxy `BdsChip` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(chipClose)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `close` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `hoverClose` | `boolean` | `false` |  |
| `iconText` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `size` | `'small' \| 'medium'` | `'medium'` |  |
| `text` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-col

- Angular: proxy `BdsCol` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `item` | `number` | `12` |  |
| `lg` | `number` | — |  |
| `md` | `number` | — |  |
| `sm` | `number` | — |  |

### bds-contextual-menu

- Angular: proxy `BdsContextualMenu` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(itemClick)` → `{ id: string; groupIndex: number; index: number; flatIndex: number }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `contextualGroups` | `ContextualGroup[]` | `[]` |  |
| `popup` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `width` | `string` | `'232px'` |  |
| `zIndex` | `string` | `'2'` |  |

Tipos:

- `ContextualGroup` = `{ id?: string; items: ContextualItem[]; }`
- `ContextualItem` = `{ id?: string; label: string; icon?: string; url?: string; target?: string; onClick?: ($event: MouseEvent) => void; }`

### bds-contextual-menu-divider

- Angular: proxy `BdsContextualMenuDivider` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-contextual-menu-item

- Angular: proxy `BdsContextualMenuItem` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `iconText` | `string` | `''` |  |
| `label` | `string` | `''` |  |

### bds-counter

- Angular: proxy `BdsCounter` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `CounterValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `number`; `(valueRemove)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `defaultValue` | `number` | `0` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `max` | `number` | `9999` |  |
| `min` | `number` | `0` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'basic' \| 'ra'` | `'basic'` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-custom-calendar

- Angular: proxy `BdsCustomCalendar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeDate)` → `Date`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `inversed` | `boolean` | `false` |  |
| `range` | `"start" \| "end"` | `'start'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `{ startDate: Date; endDate: Date }` | — |  |

### bds-custom-date-picker

- Angular: proxy `BdsCustomDatePicker` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeDate)` → `Date`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `helper` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `options` | `any[] \| string` | — |  |
| `range` | `"start" \| "end"` | `"start"` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `{ startDate: Date; endDate: Date }` | — |  |

### bds-date-picker

- Angular: proxy `BdsDatePicker` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `DatePickerValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `{ value: Date; valueFormatISO: string }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `defaultMode` | `'year' \| 'month' \| 'day'` | `'day'` |  |
| `defaultYear` | `number` | `new Date().getFullYear()` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `helper` | `string` | `''` |  |
| `inputDateSeparator` | `string` | `'/'` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `maxDate` | `Date` | `null` |  |
| `minDate` | `Date` | `null` |  |
| `rangeEndDate` | `Date` | `null` |  |
| `rangeStartDate` | `Date` | `null` |  |
| `size` | `Size` | `Size.Large` |  |
| `startWithDefaultYear` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `Date` | `null` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-date-range-picker

- Angular: proxy `BdsDateRangePicker` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `DateRangePickerValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeDateRange)` → `{ startDate: Date | null, endDate: Date | null }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `endError` | `string` | `''` |  |
| `endHelper` | `string` | `''` |  |
| `endLabel` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `startError` | `string` | `''` |  |
| `startHelper` | `string` | `''` |  |
| `startLabel` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `{ startDate: Date, endDate: Date } \| undefined` | — |  |

### bds-divider

- Angular: proxy `BdsDivider` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'basic' \| 'brand'` | `'basic'` |  |
| `width` | `string` | `'100%'` |  |

### bds-dots

- Angular: proxy `BdsDots` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(dotClick)` → `number`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `currentSlide` | `number` | `0` |  |
| `inversed` | `boolean` | `false` |  |
| `maxVisibleDots` | `number` | `5` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `totalSlides` | `number` | `0` |  |
| `variant` | `'default' \| 'instagram'` | `'default'` |  |

### bds-empty-state

- Angular: proxy `BdsEmptyState` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(primaryButtonClick)` → `void`; `(secondaryButtonClick)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `direction` | `'horizontal' \| 'vertical'` | `'vertical'` |  |
| `headline` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `primaryText` | `string` | `'Button'` |  |
| `secondaryText` | `string` | `'Button'` |  |
| `showActions` | `boolean` | `true` |  |
| `showButtonSecondary` | `boolean` | `true` |  |
| `text` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'error' \| 'empty'` | `'empty'` |  |

### bds-fab

- Angular: proxy `BdsFab` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `iconText` | `string` | `''` |  |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'bottom-right'` |  |
| `size` | `'small' \| 'medium' \| 'large'` | `'small'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'primary' \| 'secondary'` | `'primary'` |  |

### bds-file-uploader

- Angular: proxy `BdsFileUploader` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(bdsFileRemove)` → `{ index: number }`; `(bdsFileRetry)` → `{ index: number }`; `(bdsFileSelected)` → `File`; `(bdsFilesRejected)` → `{ maxFileSizeBytes: number; rejectedFiles: File[]; acceptedFiles: File[]; }`; `(bdsFilesSelected)` → `File[]`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `acceptedFileTypes` | `FileTypeConfig[]` | `[     { mimeType: 'image/*', extensions: ['.png', '.jpg', '.jpeg', '.gif'], description: 'Imágenes' },     { mimeType: 'application/pdf', extensions: ['.pdf'], description: 'PDF' },     { mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', extensions: ['.docx'], description: 'Word' },     { mimeType: 'application/msword', extensions: ['.doc'], description: 'Word' },     { mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', extensions: ['.xlsx'], description: 'Excel' },     { mimeType: 'application/vnd.ms-excel', extensions: ['.xls'], description: 'Excel' },     { mimeType: 'video/*', extensions: ['.mp4', '.mov', '.webm', '.mpeg', '.mpg', '.avi', '.mkv', '.m4v'], description: 'Video' },   ]` |  |
| `displayMode` | `'fill-image' \| 'fit-image' \| 'file'` | `'fill-image'` |  |
| `errorLabel` | `string` | `'Error al cargar el archivo. Intenta nuevamente.'` |  |
| `fileItems` | `string` | `'[]'` |  |
| `fileSizeExceededMessage` | `string` | `''` |  |
| `filesSummaryText` | `string` | `''` |  |
| `formatsHint` | `string` | `'Formatos permitidos: png. jpg. gif. mp4. mov. webm. doc. docx. xls. xlsx. No debe tener más de 500 MB.'` |  |
| `maxFileSizeBytes` | `number` | `0` |  |
| `mode` | `'full' \| 'simple'` | `'full'` | Full shows the full drop zone; simple shows a compact button/link row. |
| `moduleTitle` | `string` | `'Archivos cargados'` |  |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Layout direction for the drop zone. |
| `primaryLabel` | `string` | `'Importar archivo (png. jpg. gif)'` |  |
| `secondaryLabel` | `string` | `'El archivo no debe tener más de 500 MB'` |  |
| `selectButtonText` | `string` | `'Selecciona archivo'` |  |
| `showFilesSummary` | `boolean` | `true` |  |
| `showSecondaryLabel` | `boolean` | `true` |  |
| `simpleButtonText` | `string` | `'Cargar'` |  |
| `simpleLinkText` | `string` | `'Seleccionar archivo'` |  |
| `singleFileName` | `string` | `''` |  |
| `singleFilePreview` | `string` | `''` |  |
| `singleFileSizeLabel` | `string` | `''` |  |
| `state` | `'default' \| 'holding' \| 'uploading' \| 'success' \| 'error' \| 'disabled'` | `'default'` | Overall component state. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'single' \| 'multiple'` | `'multiple'` | Single file or multiple files upload. |
| `unsupportedFileMessage` | `string` | `'El formato del archivo no está permitido.'` |  |

Tipos:

- `FileTypeConfig` = `{ mimeType: string; extensions: string[]; description?: string; }`

### bds-fill-bar

- Angular: proxy `BdsFillBar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(valueChange)` → `number`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `max` | `number` | `100` |  |
| `min` | `number` | `0` |  |
| `mode` | `'static' \| 'interactive'` | `'static'` |  |
| `size` | `'small' \| 'medium' \| 'large'` | `'small'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `number` | — |  |
| `variant` | `'default' \| 'error' \| 'success' \| 'warning'` | `'default'` |  |

### bds-fill-range-bar

- Angular: proxy `BdsFillRangeBar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(rangeChange)` → `FillRangeBarValue`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `endValue` | `number` | — |  |
| `inversed` | `boolean` | `false` |  |
| `max` | `number` | `100` |  |
| `min` | `number` | `0` |  |
| `mode` | `'static' \| 'interactive'` | `'static'` |  |
| `size` | `'small' \| 'medium' \| 'large'` | `'small'` |  |
| `startValue` | `number` | — |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `FillRangeBarValue` = `{ start: number; end: number; }`

### bds-filters

- Angular: proxy `BdsFilters` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(applyFilters)` → `FilterCategory[]`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `categories` | `FilterCategory[]` | `[]` |  |
| `close` | `() => Promise<void>` | — |  *(sin input en el proxy)* |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) | Tema de la marca. |
| `toggle` | `() => Promise<void>` | — |  *(sin input en el proxy)* |

Tipos:

- `FilterCategory` = `{ name: string; isCheckbox: boolean; data: FilterItem[]; collapsed?: boolean; }`
- `FilterItem` = `{ id: number; text: string; active: boolean; }`

### bds-footer

- Angular: proxy `BdsFooter` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `columns`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `fb` | `string` | `''` |  |
| `ig` | `string` | `''` |  |
| `position` | `string` | `'relative'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `url` | `string` | `''` |  |
| `variant` | `'default' \| 'brand'` | `'default'` |  |
| `yt` | `string` | `''` |  |

### bds-glyphs

- Angular: proxy `BdsGlyphs` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `materialStyle` | `MaterialIconStyle` | `'filled'` |  |
| `name` | `string` | `''` |  |
| `size` | `string \| IconSize` | `'12'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `string` | `'material'` |  |

Tipos:

- `MaterialIconStyle` = `'filled' | 'outlined' | 'round'`
- `IconSize` = `enum { Small = "sm", Medium = "md", Large = "lg", '2Xl' = "2xl" }`

### bds-grid

- Angular: proxy `BdsGrid` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-header

- Angular: proxy `BdsHeader` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: `(hoverMenu)` → `string`; `(leaveMenu)` → `string`; `(pressMenu)` → `any`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `height` | `string` | `'32'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `transparent` | `boolean` | `false` |  |
| `url` | `string` | `''` |  |
| `width` | `string` | `'148'` |  |

### bds-header-content

- Angular: proxy `BdsHeaderContent` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-header-item

- Angular: proxy `BdsHeaderItem` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: `(headerItemHover)` → `string`; `(headerItemLeave)` → `string`; `(press)` → `any`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `isActive` | `boolean` | `false` |  |
| `value` | `string` | — |  |

### bds-hero

- Angular: proxy `BdsHero` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: `(primaryButtonClick)` → `void`; `(secondaryButtonClick)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `hasBackground` | `boolean` | `true` |  |
| `headline` | `string` | `''` |  |
| `image` | `HeroImage` | `null` |  |
| `inversed` | `boolean` | `false` |  |
| `justContent` | `boolean` | `false` |  |
| `primaryText` | `string` | `'Button'` |  |
| `secondaryText` | `string` | `'Button'` |  |
| `showActions` | `boolean` | `true` |  |
| `showButtonSecondary` | `boolean` | `true` |  |
| `subtitle` | `string` | `''` |  |
| `text` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'primary' \| 'secondary'` | `'primary'` |  |

Tipos:

- `HeroImage` = `{ alt?: string; mobile: ResponsiveImage; tablet?: ResponsiveImage; desktop?: ResponsiveImage; }`
- `ResponsiveImage` = `{ src: string; fit: string; position?: string; }`

### bds-icon

- Angular: proxy `BdsIcon` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `name` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-icon-button

- Angular: proxy `BdsIconButton` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `background` | `'fill' \| 'ghost' \| 'tonal'` | `'fill'` | Background style (Figma "Background" variant). - 'fill': solid neutral circle (default). - 'ghost': transparent background. - 'tonal': tinted background using the brand's interactive color. |
| `iconText` | `string` | `''` | Material Icons Outlined ligature name. Any icon from the library can be used. |
| `inversed` | `boolean` | `false` | Inverse styling for dark backgrounds (Figma "Inverse" variant). |
| `size` | `'small' \| 'medium'` | `'small'` |  |
| `state` | `'default' \| 'hover' \| 'pressed' \| 'focused' \| 'disabled'` | `'default'` | Visual state (Figma "State" variant). Forces the given state for display/QA. 'default' keeps the natural interactive states (hover/pressed/focused). |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'circular' \| 'square'` | `'circular'` | Shape (Figma "Type" variant). - 'circular': fully rounded (default). - 'square': 8px rounded corners. |
| `variant` | `'default' \| 'critical'` | `'default'` | Visual emphasis. 'critical' renders the icon in the brand's critical color over a light critical circle. |

### bds-illustration

- Angular: proxy `BdsIllustration` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `name` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-input-chat

- Angular: proxy `BdsInputChat` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeValue)` → `string`; `(sendMessage)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `placeholder` | `string` | `'Mensaje'` |  |
| `size` | `'small' \| 'medium'` | `'small'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

### bds-input-filter

- Angular: proxy `BdsInputFilter` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `InputFilterAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `options` | `{ value: string; label: string }[]` | `[]` |  |
| `placeholder` | `string` | `''` |  |
| `separator` | `string` | `','` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

### bds-input-filter-simple

- Angular: proxy `BdsInputFilterSimple` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeValue)` → `InputFilterSimpleChangeDetail`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `allowCreate` | `boolean` | `true` |  |
| `createText` | `string` | `'Agregar'` |  |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `'Cemento'` |  |
| `options` | `InputFilterSimpleOption[] \| string` | `[]` |  |
| `placeholder` | `string` | `'Ingrese Marca'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

Tipos:

- `InputFilterSimpleOption` = `{ value: string; label: string; }`
- `InputFilterSimpleChangeDetail` = `{ value: string; label: string; isCustom?: boolean; } | null`

### bds-input-number

- Angular: proxy `BdsInputNumber` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `error-icon`, `error-message`
- Formularios: sí, `TextNumberValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `number`; `(rightIconClick)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `currencyPrefix` | `string` | `''` |  |
| `decimalPlaces` | `number` | `2` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `forceShowRightIcon` | `boolean` | `false` |  |
| `helper` | `string` | `''` |  |
| `iconLeft` | `string` | `''` |  |
| `iconRight` | `string` | `''` |  |
| `integerPlaces` | `number` | `5` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `padDecimal` | `boolean` | `false` |  |
| `placeholder` | `string` | `''` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tooltip` | `boolean` | `false` |  |
| `tooltipInfo` | `boolean` | `false` |  |
| `tooltipPosition` | `TooltipPosition` | `'right'` |  |
| `tooltipText` | `string` | `''` |  |
| `tooltipTextInfo` | `string` | `''` |  |
| `value` | `number` | `null` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`
- `TooltipPosition` = `'top' | 'top-right' | 'top-left' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'right'`

### bds-input-password

- Angular: proxy `BdsInputPassword` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `TextValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `string`; `(inputValue)` → `KeyboardEvent`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `helper` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `placeholder` | `string` | `''` |  |
| `security` | `'empty' \| 'low' \| 'mid' \| 'high'` | `'empty'` |  |
| `showSecurity` | `boolean` | `true` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-input-phone

- Angular: proxy `BdsInputPhone` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `InputPhoneValueAccessorDirective` (ngModel / formControl)
- Eventos: `(countryCodeChange)` → `number`; `(phoneValueChange)` → `{ countryCode: number; number: number }`; `(valueChange)` → `number`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `countryCode` | `number` | `null` |  |
| `countryCodes` | `CountryPhoneCode[]` | `[]` |  |
| `disabled` | `boolean` | `false` |  |
| `disabledCountryCode` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `helper` | `string` | `''` |  |
| `integerPlaces` | `number` | `9` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `phoneValue` | `InputPhone` | `{ countryCode: null, number: null }` |  |
| `placeholder` | `string` | `'Placeholder'` |  |
| `searchPlaceholder` | `string` | `'Buscar país'` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `number` | `null` |  |

Tipos:

- `CountryPhoneCode` = `{ name: string; code: string; }`
- `InputPhone` = `{ countryCode: number; number: number; }`
- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-input-search

- Angular: proxy `BdsInputSearch` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `SearchValueAccessorDirective` (ngModel / formControl)
- Eventos: `(clear)` → `void`; `(inputValue)` → `string`; `(searchValueChange)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `completed` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `embed` | `boolean` | `false` | Variante compacta (borde 1px, padding 8×16, tipografía large / line-height x3large). Misma silueta que el campo de búsqueda del checklist antes de reutilizar este componente. |
| `error` | `string` | `''` |  |
| `helper` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `placeholder` | `string` | `''` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-input-search-checklist

- Angular: proxy `BdsInputSearchChecklist` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(optionChange)` → `ChecklistChangeDetail`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Deshabilita el campo de búsqueda. |
| `error` | `string` | `''` | Mensaje de error. Activa el estado de error del input reutilizado. |
| `helper` | `string` | `''` | Texto de ayuda bajo el campo. |
| `inversed` | `boolean` | `false` | Variante inversa del input (p. ej. sobre fondo oscuro). |
| `label` | `string` | `''` | Etiqueta del campo (opcional). Se reenvía a `bds-input-search`. |
| `options` | `ChecklistOption[] \| string` | `[]` | Lista de opciones como array o JSON string. Formato: `[{ id, label, checked }]` |
| `placeholder` | `string` | `'Buscar...'` | Placeholder del campo de búsqueda. |
| `selectAllLabel` | `string` | `'Todos'` | Etiqueta del ítem "Seleccionar todos". |
| `showSelectAll` | `boolean` | `false` | Muestra un ítem "Seleccionar todos" al inicio de la lista. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `ChecklistOption` = `{ id: string; label: string; checked: boolean; }`
- `ChecklistChangeDetail` = `{ id: string; label: string; checked: boolean; options: ChecklistOption[]; }`

### bds-input-select

- Angular: proxy `BdsInputSelect` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `SelectValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `{ value: string; label: string }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `allowTypedValue` | `boolean` | `false` |  |
| `autocomplete` | `boolean` | `false` |  |
| `clearAfterSelection` | `boolean` | `false` |  |
| `dataNotFoundText` | `string` | `'No se encontraron datos.'` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `filterMode` | `'startsWith' \| 'includes'` | `'startsWith'` |  |
| `helper` | `string` | `''` |  |
| `hideSelected` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `optionsList` | `{ value: string; label: string }[] \| string` | `[]` |  |
| `placeholder` | `string` | `''` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |
| `zIndex` | `string` | `''` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-input-text

- Angular: proxy `BdsInputText` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `TextValueAccessorDirective` (ngModel / formControl)
- Eventos: `(blur)` → `FocusEvent`; `(changeValue)` → `string`; `(focus)` → `FocusEvent`; `(keydown)` → `KeyboardEvent`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `helper` | `string` | `''` |  |
| `iconLeft` | `string` | `''` |  |
| `iconRight` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `maxLength` | `number` | — |  |
| `onlyNumbers` | `boolean` | `false` |  |
| `placeholder` | `string` | `''` |  |
| `prefixText` | `string` | `''` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tooltipInfo` | `boolean` | `false` |  |
| `tooltipTextInfo` | `string` | `''` |  |
| `value` | `string` | `''` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-layout

- Angular: proxy `BdsLayout` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`, `header`, `sidebar`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `marginLeft` | `number` | `0` |  |

### bds-link

- Angular: proxy `BdsLink` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `icon-left`, `icon-right`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `ellipsis` | `boolean` | `false` |  |
| `href` | `string` | `''` |  |
| `iconPosition` | `'left' \| 'right'` | `'left'` |  |
| `iconText` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `rel` | `string` | `''` |  |
| `size` | `'small' \| 'medium' \| 'large' \| 'xlarge'` | `'medium'` |  |
| `target` | `string` | `''` |  |
| `text` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tooltipPosition` | `'top' \| 'bottom'` | `'top'` |  |
| `underline` | `boolean` | `true` |  |
| `variant` | `'primary' \| 'secondary' \| 'neutral'` | `'primary'` |  |

### bds-list

- Angular: proxy `BdsList` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `items` | `string \| BdsListRow[]` | `'[]'` | JSON (`BdsListRow[]`). Si está vacío, se proyecta `<slot />`. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'full' \| 'classic' \| 'basic'` | `'full'` | Alineado con el átomo item list (`full` ícono + texto, `classic` dos líneas, `basic` una línea). |

Tipos:

- `BdsListRow` = `{ title: string; subtitle?: string; icon?: string; }`

### bds-list-check

- Angular: proxy `BdsListCheck` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(bdsChange)` → `{ index: number; page: string; href: string; checked: boolean }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `items` | `ListCheckItem[] \| string` | `[]` | Igual que en `bds-breadcrumbs`: arreglo o JSON string. Formato de cada ítem: `{ page: string; href: string; checked?: boolean }`. |
| `variant` | `ListCheckVariant` | `'bottom-sheet'` | Variante visual del selector. - bottom-sheet: panel inferior con manejador de arrastre y esquinas superiores redondeadas. - card: tarjeta flotante con todos los bordes redondeados y sombra. |

Tipos:

- `ListCheckItem` = `{ page: string; href: string; checked?: boolean; }`
- `ListCheckVariant` = `'bottom-sheet' | 'card'`

### bds-list-item

- Angular: proxy `BdsListItem` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `icon` | `boolean` | `false` | Solo variante Full: si `true`, se muestra `icon-text` como Material Icons Outlined a la izquierda. |
| `iconText` | `string` | `'add_box'` | Nombre Material (Outlined), p. ej. `add_box`. |
| `subtitle` | `string` | `''` | Si la variante resuelta es Basic, no se pinta subtítulo aunque venga una cadena en la prop (evita inconsistencias UI). |
| `text` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'full' \| 'classic' \| 'basic' \| 'auto'` | `'auto'` | `'auto'` inferido por `icon` + `subtitle` (histórico). |

### bds-list-menu

- Angular: proxy `BdsListMenu` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`, `topbar`
- Formularios: no
- Eventos: `(listMenuItemClick)` → `{ index: number; item: ListMenuItemAppRow; navigationLevel: 'root' | 'nested'; }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `inversed` | `boolean` | `false` | Superficie inversa para texto/claridad sobre fondos oscuros (tokens de tipografía claros). No fuerza fondo en el layout: usa el mismo color de lienzo que aplique tu app/story host. |
| `items` | `string \| ListMenuItemAppRow[]` | `'[]'` | Filas `ListMenuItemAppRow[]` o JSON string. Vacío ⇒ `<slot />`. |
| `maxItemsPerGroup` | `number` | `10` | Máximo de ítems por grupo (recomendación 10). Se recorta desde el índice 0. |
| `sectionDescription` | `string` | `''` | Texto de apoyo bajo el título. |
| `sectionTitle` | `string` | `''` | Título de la sección. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `ListMenuItemAppRow` = `{ id?: string; label: string; description?: string; showDescription?: boolean; showIcon?: boolean; iconPreset?: 'material' | 'bricks-app'; iconText?: string; trailingType?: ListMenuItemTrailingType; badgeNumber?: number; disabled?: boolean; active?: boolean; inversed?: boolean; submenu?: ListMenuItemAppRow[]; }`
- `ListMenuItemTrailingType` = `'badge' | 'next-level' | 'only'`

### bds-list-menu-item-app

- Angular: proxy `BdsListMenuItemApp` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(itemClick)` → `{ label: string }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` |  |
| `badgeNumber` | `number` | `0` |  |
| `description` | `string` | `''` |  |
| `disabled` | `boolean` | `false` |  |
| `iconPreset` | `'material' \| 'bricks-app'` | `'material'` | `material` usa `icon-text` (Material Outlined); `bricks-app` usa el icono marca de ejemplo (fill `currentColor`). |
| `iconText` | `string` | `'token'` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `showDescription` | `boolean` | `false` |  |
| `showIcon` | `boolean` | `true` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `trailingType` | `'badge' \| 'next-level' \| 'only'` | `'only'` | `badge` · `next-level` (chevron) · `only` (sin trailing). |

### bds-loader-bar

- Angular: proxy `BdsLoaderBar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `counter` | `number` | `0` |  |
| `error` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `'Label'` |  |
| `size` | `'small' \| 'medium' \| 'large'` | `'small'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'primary' \| 'secondary' \| 'skeleton'` | `'primary'` |  |

### bds-loader-circle

- Angular: proxy `BdsLoaderCircle` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `size` | `'small' \| 'medium' \| 'large'` | `'small'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-logo

- Angular: proxy `BdsLogo` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `appearance` | `'brand' \| 'neutral' \| 'inversed'` | `'brand'` |  |
| `brand` | `'pacasmayo' \| 'pacaspro' \| 'ayu' \| 'maker' \| 'construyex' \| 'digou' \| 'cantera' \| 'isicom' \| 'pentagono'` | `'pacasmayo'` |  |
| `isVertical` | `boolean` | — |  |
| `size` | `Size` | `Size.Large` |  |
| `variant` | `'imagotype' \| 'isotype'` | `'imagotype'` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-map

- Angular: proxy `BdsMap` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `provider`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `animateMobility` | `boolean` | `false` | Si es true y el motor es `leaflet`, las movilidades oscilan levemente; por defecto quedan fijas en coordenadas. |
| `basemapStyle` | `'full-color' \| 'light'` | `'full-color'` |  |
| `centerLat` | `number` | `-12.0464` |  |
| `centerLng` | `number` | `-77.0428` |  |
| `mapEngine` | `'leaflet' \| 'custom'` | `'leaflet'` | `leaflet` integra teselas públicas desde `tile-url-template`; `custom` solo proyecta la ranura para otro SDK o API. |
| `mobility` | `MapsMobilityPoint[] \| string` | `[...DEFAULT_MOBILITY]` | Vehículos u otros marcadores dinámicos: arreglo o cadena JSON. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tileAttribution` | `string` | — | Atribución de la capa; se muestra sólo cuando Leaflet muestra attribution. |
| `tileUrlTemplate` | `string` | — | Plantilla URL de teselas raster (marcadores `{s}`, `{z}`, `{x}`, `{y}`). Si se omite, se elige una capa abierta por `basemap-style`. |
| `useDeviceLocation` | `boolean` | `false` | Si es true intenta obtener lat/lng reales del navegador (`navigator.geolocation`). Requiere permiso del usuario y contexto seguro (HTTPS o localhost). Sin permiso se usa solo `user-location`. |
| `userLocation` | `MapsUserLocation \| string` | `{     lat: -12.0464,     lng: -77.0428,   }` | Posición marcada como “aquí”: objeto o cadena JSON. Ignorada como pin mientras exista ubicación GPS y `use-device-location`. |
| `variant` | `'rectangle' \| 'box'` | `'rectangle'` |  |
| `zoomLevel` | `number` | `14` | Escala inicial del mapa (Leaflet). |

Tipos:

- `MapsMobilityPoint` = `{ lat: number; lng: number; label?: string; }`
- `MapsUserLocation` = `{ lat: number; lng: number; }`

### bds-menu

- Angular: proxy `BdsMenu` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `idCurrentMenu` | `string` | `''` |  |
| `navigations` | `Navigation[]` | `[]` |  |
| `position` | `string` | `'absolute'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `top` | `string` | `'60'` |  |

Tipos:

- `Navigation` = `{ items?: NavigationItem[]; columns?: NavigationRichColumn[]; }`
- `NavigationItem` = `{ text: string; subItems?: NavigationSubItem[]; }`
- `NavigationSubItem` = `{ text: string; url: string; target: string; }`
- `NavigationRichColumn` = `{ title?: string; rows: NavigationRichRow[]; }`
- `NavigationRichRow` = `{ text: string; url?: string; target?: string; icon?: boolean; variant?: 'default' | 'header'; viewAllUrl?: string; viewAllText?: string; children?: NavigationRichRow[]; }`

### bds-modal

- Angular: proxy `BdsModal` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: `(close)` → `void`; `(primaryButtonClick)` → `void`; `(secondaryButtonClick)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `hiddenCloseButton` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `maxWidthDesktop` | `string` | `'544px'` |  |
| `maxWidthMobile` | `string` | `'328px'` |  |
| `open` | `boolean` | `false` |  |
| `primaryText` | `string` | `'primary'` |  |
| `secondaryText` | `string` | `'secondary'` |  |
| `showActions` | `boolean` | `false` |  |
| `showButtonSecondary` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-module-search-list

- Angular: proxy `BdsModuleSearchList` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(clear)` → `void`; `(itemSelect)` → `{ index: number; item: ModuleSearchListItem; }`; `(searchValueChange)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `autoFilter` | `boolean` | `true` | Filtra filas localmente por `value` (coincidencia en título, subtítulo, textos de advance o `text` en simple). |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `helper` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `items` | `ModuleSearchListItem[] \| string` | `[]` | Filas como arreglo o JSON string (canon pricing-table / benefits). |
| `label` | `string` | `''` |  |
| `listVariant` | `'advance' \| 'simple'` | `'advance'` | Modo de filas de la lista: **advance** (producto + stock + precio) o **simple** (texto único). |
| `panelOpen` | `boolean` | `false` | Fuerza el panel de resultados visible (útil en Storybook o estado controlado). |
| `placeholder` | `string` | `''` |  |
| `sectionTitle` | `string` | `''` | Título de sección sobre la lista (ej. "Productos", "Departamentos"). En modo simple puede omitirse (lista sin cabecera; p. ej. búsqueda por localidad). |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

Tipos:

- `ModuleSearchListItem` = `ModuleSearchListAdvanceItem | ModuleSearchListSimpleItem`
- `ModuleSearchListAdvanceItem` = `{ title: string; subtitle?: string; /** Ej. "Stock : 45" */ stock?: string; stockTone?: 'success' | 'critical'; /** Ej. "P. venta: S/ 32.00" */ amount?: string; }`
- `ModuleSearchListSimpleItem` = `{ text: string; }`

### bds-nav-collapse

- Angular: proxy `BdsNavCollapse` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: `(navCollapseChange)` → `boolean`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `collapseTitle` | `string` | `'Nav Collapse title'` | Texto del título (Figma: "Nav Collapse title"). |
| `device` | `'desktop' \| 'mobile'` | `'desktop'` |  |
| `disabled` | `boolean` | `false` |  |
| `expanded` | `boolean` | `false` |  |
| `size` | `'small' \| 'medium'` | `'medium'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-nav-collapse-group

- Angular: proxy `BdsNavCollapseGroup` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-navbar

- Angular: proxy `BdsNavbar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `actionableClick` | `() => void` | — |  |
| `actionableIcon` | `string` | `'add'` |  |
| `fixed` | `boolean` | `true` |  |
| `hasActionable` | `boolean` | `false` |  |
| `position` | `'bottom' \| 'top'` | `'bottom'` |  |
| `showLabels` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-navbar-item

- Angular: proxy `BdsNavbarItem` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(itemClick)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` |  |
| `badgeCount` | `number` | `0` |  |
| `icon` | `string` | `''` |  |
| `label` | `string` | `''` |  |
| `showBadge` | `boolean` | `false` |  |
| `theme` | `BricksBrands \| ''` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

### bds-notification-menu

- Angular: proxy `BdsNotificationMenu` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(itemClick)` → `{ id: string; index: number }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `clickToRemove` | `boolean` | `false` |  |
| `notifications` | `Notification[]` | `[]` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `width` | `string` | `'366px'` |  |

Tipos:

- `Notification` = `{ id?: string; title: string; content?: string; icon?: string; url?: string; target?: string; useCustomContent?: boolean; nameCustomContent?: string; onClick?: ($event: MouseEvent) => void; }`

### bds-notification-menu-item

- Angular: proxy `BdsNotificationMenuItem` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `content` | `string` | `''` |  |
| `iconText` | `string` | `''` |  |
| `label` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-option

- Angular: proxy `BdsOption` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(clickOption)` → `{ value: string; label: string }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `cssClassTheme` | `string` | — |  |
| `label` | `string` | `''` |  |
| `showAddText` | `boolean` | `false` |  |
| `value` | `string` | `'-1'` |  |

### bds-option-menu

- Angular: proxy `BdsOptionMenu` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(itemClick)` → `OptionMenuItem`; `(itemToggle)` → `{ id: string; expanded: boolean }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `items` | `OptionMenuItem[] \| string` | `[]` | Ítems del menú. Dos formas de cargarlos: 1) Propiedad JS (recomendado en framework: React/Angular/Vue/vanilla):    `el.items = [{ label: 'Item menu', url: '#' }, { label: 'Item menu', children: [{ label: 'Item 2' }] }];` 2) Atributo HTML como string JSON (útil en HTML estático, ej. copiar el snippet de Storybook):    `<bds-option-menu items='[{"label":"Item menu","url":"#"}]'></bds-option-menu>` Cada ítem admite `label` (texto), `url` (navega, `<a>`) o `children` (lo vuelve expandible: la fila pasa a `<button>` y el chevron `chevron_right` rota 90° al abrir). |
| `maxHeight` | `string` | `'400px'` | Alto máximo del listado antes de habilitar scroll interno. |
| `menuTitle` | `string` | `'Title'` | Texto del encabezado (Figma: "Title"). |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `OptionMenuItem` = `{ id?: string; label: string; url?: string; target?: string; children?: OptionMenuChildItem[]; }`
- `OptionMenuChildItem` = `{ id?: string; label: string; url?: string; target?: string; }`

### bds-pagination-advanced

- Angular: proxy `BdsPaginationAdvanced` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(handleCurrent)` → `number`; `(handleFirst)` → `number`; `(handleLast)` → `number`; `(handleNext)` → `number`; `(handlePageJump)` → `number`; `(handlePrev)` → `number`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `arrowSecond` | `boolean` | `false` |  |
| `currentPageIn` | `number \| string` | `0` |  |
| `first` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `last` | `string` | `''` |  |
| `next` | `string` | `''` |  |
| `prev` | `string` | `''` |  |
| `showPageJump` | `boolean` | `true` | Muestra el selector "Ir a página" para saltar directamente a una página. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `total` | `number` | `8` |  |

### bds-pagination-basic

- Angular: proxy `BdsPaginationBasic` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(handleCurrent)` → `number`; `(handleFirst)` → `number`; `(handleLast)` → `number`; `(handleNext)` → `number`; `(handlePrev)` → `number`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `arrowSecond` | `boolean` | `false` |  |
| `currentPageIn` | `number \| string` | `0` |  |
| `first` | `string` | `""` |  |
| `inversed` | `boolean` | `false` |  |
| `last` | `string` | `""` |  |
| `next` | `string` | `""` |  |
| `prev` | `string` | `""` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `total` | `number` | `8` |  |
| `totalText` | `string` | `'de'` |  |
| `type` | `'numeric' \| 'dropdown'` | `'numeric'` |  |

### bds-pricing-table

- Angular: proxy `BdsPricingTable` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `amount` | `string` | `'00.00'` | Monto principal. |
| `benefits` | `PricingTableBenefitRow[] \| string` | `[]` | Igual que `items` en `bds-breadcrumbs`: arreglo o string JSON. Cada fila: `{ label, value, tone?: 'positive' \| 'negative' \| 'neutral' }`. Vacío o `[]` usa el placeholder del diseño (10 filas). |
| `currencyPrefix` | `string` | `'S/'` | Prefijo de moneda (ej. "S/"). |
| `current` | `boolean` | `false` | Plan actual: deshabilita el botón y muestra "Plan actual". |
| `namePlan` | `string` | `'Name plan'` | Nombre del plan. |
| `pastAmount` | `string` | `'Antes S/ 00.00'` | Texto del monto anterior (ej. "Antes S/ 00.00"). |
| `primaryLabel` | `string` | `'Obtener plan'` | Texto del botón principal. |
| `showPastAmount` | `boolean` | `true` | Muestra u oculta el monto anterior. |
| `showTag` | `boolean` | `true` | Muestra u oculta la etiqueta (tag de oferta / éxito). |
| `tagLabel` | `string` | `'Label tag'` | Texto de la etiqueta. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) | Tema de la marca. |

Tipos:

- `PricingTableBenefitRow` = `{ label: string; value: string; tone?: PricingTableBenefitTone; }`
- `PricingTableBenefitTone` = `'positive' | 'negative' | 'neutral'`

### bds-progress-bar

- Angular: proxy `BdsProgressBar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `caption` | `string` | `'Label'` |  |
| `error` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `'Label'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `number` | `0` |  |

### bds-radio

- Angular: proxy `BdsRadio` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `name` | `string` | `''` |  |
| `theme` | `string` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

### bds-radio-button

- Angular: proxy `BdsRadioButton` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeValue)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-radio-card

- Angular: proxy `BdsRadioCard` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeChecked)` → `{ index: number, value: string, checked: boolean }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` |  |
| `content` | `string` | `''` |  |
| `disabled` | `boolean` | `false` |  |
| `index` | `number` | `0` |  |
| `inversedCard` | `boolean` | `false` |  |
| `isvertical` | `boolean` | `false` |  |
| `name` | `string` | `''` |  |
| `size` | `'small' \| 'large'` | `'small'` |  |
| `src` | `string` | `''` |  |
| `text` | `string` | `'Title'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `""` |  |
| `variant` | `'image' \| 'svg' \| 'icon'` | `'image'` |  |

### bds-radio-group

- Angular: proxy `BdsRadioGroup` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `RadioGroupValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `defaultValue` | `string` | `''` |  |
| `direction` | `'horizontal' \| 'vertical'` | `'vertical'` |  |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `name` | `string` | `'bds-default'` |  |
| `options` | `radioOption[]` | `[]` |  |
| `size` | `Exclude<Size, Size.Small \| Size.Xsmall>` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-rating

- Angular: proxy `BdsRating` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `RatingValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `number`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `color` | `string` | `''` |  |
| `colorActive` | `string` | `''` |  |
| `colorReadOnly` | `string` | `''` |  |
| `colorReadOnlyActive` | `string` | `''` |  |
| `colorReadOnlyActiveInversed` | `string` | `''` |  |
| `colorReadOnlyInversed` | `string` | `''` |  |
| `custom` | `boolean` | `false` |  |
| `defaultValue` | `number` | `0` |  |
| `icon` | `string` | `'star'` |  |
| `inversed` | `boolean` | `false` |  |
| `readOnly` | `boolean` | `false` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-row

- Angular: proxy `BdsRow` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-scroll

- Angular: proxy `BdsScroll` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `childrenAnimationClass` | `string` | `''` |  |
| `scrollTarget` | `HTMLElement` | `null` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `thumbOffset` | `number` | `0` |  |
| `top` | `string` | `'0'` |  |
| `zIndex` | `string` | `'0'` |  |

### bds-sidenav

- Angular: proxy `BdsSidenav` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(clickButtonFooter)` → `MouseEvent`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `buttonIconFooter` | `string` | `''` |  |
| `buttonTextFooter` | `string` | `''` |  |
| `copyright` | `string` | `''` |  |
| `defaultCollapsed` | `boolean` | `false` |  |
| `height` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `isOverlay` | `boolean` | `false` |  |
| `mobileOpen` | `boolean` | `false` |  |
| `navigationList` | `SidenavGroup[]` | `[]` |  |
| `sizeScreen` | `'mobile' \| 'tablet' \| 'desktop'` | `'desktop'` |  |
| `sublistFlyoutOnClick` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `toggleMobile` | `() => Promise<void>` | — |  *(sin input en el proxy)* |
| `top` | `number` | `0` |  |
| `variant` | `'default' \| 'dashboard'` | `'default'` |  |
| `version` | `string` | `''` |  |

Tipos:

- `SidenavGroup` = `{ items: SidenavItem[]; }`
- `SidenavItem` = `{ icon?: string; text: string; url?: string; isActive?: boolean; isOpen?: boolean; subItemList?: SidenavSubItem[]; }`
- `SidenavSubItem` = `{ text: string; url: string; isActive?: boolean; }`

### bds-sidenav-body

- Angular: proxy `BdsSidenavBody` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-sidenav-divider

- Angular: proxy `BdsSidenavDivider` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-sidenav-footer

- Angular: proxy `BdsSidenavFooter` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(pressItem)` → `any`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` |  |
| `iconText` | `string` | `''` |  |
| `label` | `string` | `''` |  |

### bds-sidenav-item

- Angular: proxy `BdsSidenavItem` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(pressItem)` → `any`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` |  |
| `iconText` | `string` | `''` |  |
| `label` | `string` | `''` |  |

### bds-skeleton

- Angular: proxy `BdsSkeleton` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `height` | `string` | `'24px'` | Alto del skeleton (ej: '24px') |
| `width` | `string` | `'100%'` | Ancho del skeleton (ej: '120px', '60%', etc.) |

### bds-slider

- Angular: proxy `BdsSlider` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `SliderValueAccessorDirective` (ngModel / formControl)
- Eventos: `(sliderChange)` → `number`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `max` | `number` | `100` |  |
| `maxLabel` | `string` | `''` |  |
| `min` | `number` | `0` |  |
| `minLabel` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `number` | `0` |  |

### bds-slider-range

- Angular: proxy `BdsSliderRange` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(rangeChange)` → `SliderRangeValue`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `endLabel` | `string` | `'Hasta'` |  |
| `endValue` | `number` | `100` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `max` | `number` | `100` |  |
| `maxLabel` | `string` | `''` |  |
| `min` | `number` | `0` |  |
| `minLabel` | `string` | `''` |  |
| `showInputs` | `boolean` | `true` |  |
| `startLabel` | `string` | `'Desde'` |  |
| `startValue` | `number` | `0` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `SliderRangeValue` = `{ start: number; end: number; }`

### bds-snackbar

- Angular: proxy `BdsSnackbar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `isbutton` | `boolean` | `false` |  |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` |  |
| `position` | `'top-left' \| 'top-center' \| 'top-right' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right'` | `'bottom-center'` |  |
| `second` | `number` | `5` |  |
| `text` | `string` | `''` |  |
| `theme` | `BricksBrands \| 'light' \| 'dark'` | tema activo (`bricks-theme`) |  |

### bds-spinner

- Angular: proxy `BdsSpinner` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `inversed` | `boolean` | `false` |  |
| `size` | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge' \| '2xlarge'` | `'small'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-splash

- Angular: proxy `BdsSplash` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `illustration`, `logo`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `contentInversed` | `boolean` | `false` | Invierte el color de todo el contenido del splash (ilustración, logo, loader y texto de versión). El fondo de marca no se invierte. |
| `showIllustration` | `boolean` | `false` | Muestra el área de ilustración sobre el logo. El contenido se provee via slot name="illustration". |
| `showLoader` | `boolean` | `false` | Muestra el spinner de carga debajo del logo. Úsalo mientras la app inicializa. |
| `showVersion` | `boolean` | `true` | Muestra el texto de versión en la parte inferior. |
| `textColor` | `string` | `''` | Color del texto de versión (y tipografía asociada al splash). Si no se define, se usa el token de marca (`neutral-lightest`). Ejemplo: `#ffffff`, `var(--token)`. |
| `versionText` | `string` | `'Versión 1.0'` | Texto de la versión mostrado al pie del splash. Ejemplo: "Versión 1.0" |

### bds-stats

- Angular: proxy `BdsStats` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(statClick)` → `Stat`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `inversed` | `boolean` | `false` |  |
| `isRowWrap` | `boolean` | `false` |  |
| `stats` | `Stat[]` | `[]` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'actionable' \| 'informative'` | `'informative'` |  |
| `visibleCount` | `3 \| 4 \| 5` | `5` |  |
| `widthMode` | `'adaptable' \| 'fixed'` | `'adaptable'` |  |

Tipos:

- `Stat` = `{ id: string; title: string; value: string; icon: { name: string; color?: string; }; isSelected?: boolean; onClick?: ($event: MouseEvent, stat: Stat) => void; }`

### bds-step

- Angular: proxy `BdsStep` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `current` | `number` | `0` |  |
| `iconText` | `string` | `""` |  |
| `index` | `number` | `0` |  |
| `label` | `string` | `''` |  |
| `state` | `'auto' \| 'error' \| 'indeterminated'` | `'auto'` |  |
| `step` | `string` | `''` |  |

### bds-step-list

- Angular: proxy `BdsStepList` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-step-panel

- Angular: proxy `BdsStepPanel` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `current` | `number` | `0` |  |
| `index` | `number` | `0` |  |

### bds-stepper

- Angular: proxy `BdsStepper` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `current` | `number` | `0` |  |
| `direction` | `"horizontal" \| "vertical"` | `"horizontal"` |  |
| `inversed` | `boolean` | `false` |  |
| `maxWidthLabel` | `string` | `'180px'` |  |
| `minWidthLabel` | `string` | `'180px'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-sticky-notification

- Angular: proxy `BdsStickyNotification` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(buttonClick)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `alignment` | `'default' \| 'center'` | `'default'` | Default: mensaje a la izquierda y CTA a la derecha. Center: grupo centrado. |
| `background` | `'solid' \| 'transparent'` | `'solid'` | Fondo de la barra: solid (brand secondary darkest) o transparent. |
| `buttonText` | `string` | `'Button'` |  |
| `device` | `'desktop' \| 'mobile'` | `'desktop'` | Desktop/tablet vs mobile (padding y ancho de referencia en documentación). |
| `iconText` | `string` | `'favorite_border'` | Material Icon name (Figma: favorite_border). |
| `label` | `string` | `'Label Sticky notification'` |  |
| `showButton` | `boolean` | `true` |  |
| `showIcon` | `boolean` | `true` |  |
| `sticky` | `boolean` | `false` | Activa position: sticky en el eje indicado por sticky-placement. |
| `stickyPlacement` | `'top' \| 'bottom'` | `'top'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-switch

- Angular: proxy `BdsSwitch` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `SwitchValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeChecked)` → `boolean`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `icon` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `size` | `'small' \| 'medium'` | `"small"` |  |
| `textLeft` | `string` | `""` |  |
| `textRight` | `string` | `""` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-tab

- Angular: proxy `BdsTab` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `iconText` | `IconText` | — |  |
| `label` | `string` | `''` |  |

Tipos:

- `IconText` = `enum { HOME = "home", GROUP = "group", ABC = "abc", STAR_RATE = "star_rate", NONE = "none" }`

### bds-tab-list

- Angular: proxy `BdsTabList` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `selectedIndex` | `number` | `0` |  |

### bds-tab-panel

- Angular: proxy `BdsTabPanel` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-table

- Angular: proxy `BdsTable` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `columnAuto` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `stickyHeader` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-table-body

- Angular: proxy `BdsTableBody` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-table-header

- Angular: proxy `BdsTableHeader` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-tabs

- Angular: proxy `BdsTabs` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` |  |
| `selectedIndex` | `number` | `0` |  |
| `sticky` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

### bds-tag

- Angular: proxy `BdsTag` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `text` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `'critical' \| 'warning' \| 'success' \| 'informative' \| 'extra-option' \| 'skeleton' \| 'test'` | `'extra-option'` |  |

### bds-td

- Angular: proxy `BdsTd` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-text-button

- Angular: proxy `BdsTextButton` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `feedback` | `TextButtonFeedback` | `'default'` | Variante semántica de color respecto al feedback (default, success, warning, critical, informative). |
| `text` | `string` | `'TextButton'` | Etiqueta visible. |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` |  |

Tipos:

- `TextButtonFeedback` = `'default' | 'success' | 'warning' | 'critical' | 'informative'`

### bds-textarea

- Angular: proxy `BdsTextarea` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: sí, `TextValueAccessorDirective` (ngModel / formControl)
- Eventos: `(changeValue)` → `string`; `(inputValue)` → `KeyboardEvent`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `helper` | `string` | `''` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `maxlength` | `number` | `0` |  |
| `mode` | `'default' \| 'chat'` | `'default'` |  |
| `placeholder` | `string` | `''` |  |
| `row` | `number` | `4` |  |
| `size` | `'small' \| 'medium'` | `'medium'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `value` | `string` | `''` |  |

### bds-time-picker

- Angular: proxy `BdsTimePicker` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeValue)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` |  |
| `format` | `'12h' \| '24h'` | `'12h'` |  |
| `helper` | `string` | `''` |  |
| `hourStep` | `number` | `1` |  |
| `iconLeft` | `string` | `''` |  |
| `iconRight` | `string` | `'schedule'` |  |
| `inversed` | `boolean` | `false` |  |
| `label` | `string` | `''` |  |
| `minuteStep` | `number` | `5` |  |
| `placeholder` | `string` | `'hh:mm AM'` |  |
| `size` | `Size` | `Size.Large` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tooltipInfo` | `boolean` | `false` |  |
| `tooltipTextInfo` | `string` | `''` |  |
| `value` | `string` | `''` |  |

Tipos:

- `Size` = `enum { Small = "sm", Medium = "md", Large = "lg", Xsmall = "xs" }`

### bds-timeline-route

- Angular: proxy `BdsTimelineRoute` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `cardInfo` | `string[] \| string` | `[]` | Información adicional del card como array JSON (ej: '["Volumen: 8m³", "Despacho 2 de 5"]'). |
| `cardTitle` | `string` | `''` | Título del card (ej: "Detalles del despacho"). Requiere show-card="true". |
| `destinationAddress` | `string` | `''` | Dirección del punto de destino. |
| `destinationLabel` | `string` | `'Destino'` | Etiqueta del punto de destino (debajo de la barra). |
| `destinationName` | `string` | `'DESTINO'` | Nombre del punto de destino (ej: "OBRA"). |
| `destinationTime` | `string` | `'-- : --'` | Hora en el punto de destino (ej: "-- : --"). Vacío si aún no se conoce. |
| `inversed` | `boolean` | `false` | Modo inverso: superficie oscura (dark mode). |
| `originAddress` | `string` | `''` | Dirección del punto de origen. |
| `originLabel` | `string` | `'Origen'` | Etiqueta del punto de origen (debajo de la barra). |
| `originName` | `string` | `'ORIGEN'` | Nombre del punto de origen (ej: "DINO CHICLAYO"). |
| `originTime` | `string` | `''` | Hora en el punto de origen (ej: "2:10 PM"). |
| `progress` | `number` | `50` | Porcentaje de progreso completado (0-100). Aplica sólo cuando state="progress". |
| `showCard` | `boolean` | `false` | Muestra un card contenedor con fondo y padding (útil para integrarlo en listas o vistas). |
| `showLocationDetails` | `boolean` | `true` | Muestra los detalles de ubicación (nombre, dirección, hora) de origen y destino. |
| `state` | `TimelineRouteState` | `'start'` | Estado de la ruta. - start: sin progreso, barra verde vacía. - progress: en camino, barra verde con avance según `progress`. - end: llegó al destino, barra verde completa. - disabled: tracking no disponible, barra y bolita grises (neutral-medium / neutral-dark en inversed). |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) | Marca/brand del design system. |

Tipos:

- `TimelineRouteState` = `'start' | 'progress' | 'end' | 'disabled'`

### bds-toggle-button-group

- Angular: proxy `BdsToggleButtonGroup` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(bdsChange)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Deshabilita el grupo completo. |
| `items` | `ToggleItem[]` | `[]` |  |
| `showArrowsOnMobile` | `boolean` | `true` | Si true, muestra flechas en mobile para desplazar. |
| `size` | `'medium' \| 'small'` | `'medium'` | Tamaño visual: medium (más gordito) o small (más delgado). |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) | Tema de la marca. |
| `value` | `string` | — | Valor seleccionado (controlado). Si no se pasa, el componente maneja su propio estado. |

Tipos:

- `ToggleItem` = `string | { label: string; value: string; disabled?: boolean; }`

### bds-toggle-icon

- Angular: proxy `BdsToggleIcon` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeToggle)` → `string`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `iconLeft` | `string` | `''` |  |
| `iconRight` | `string` | `''` |  |
| `isIconMaterial` | `boolean` | `true` |  |
| `selectedValue` | `string` | `''` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tooltipTextLeft` | `string` | `''` |  |
| `tooltipTextRight` | `string` | `''` |  |
| `valueLeft` | `string` | `''` |  |
| `valueRight` | `string` | `''` |  |

### bds-tooltip

- Angular: proxy `BdsTooltip` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `inversed` | `boolean` | `false` |  |
| `position` | `TooltipPosition` | `'bottom'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tooltipOffsetX` | `string` | — |  |

Tipos:

- `TooltipPosition` = `'top' | 'top-right' | 'top-left' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'right'`

### bds-tooltip-content

- Angular: proxy `BdsTooltipContent` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-tooltip-trigger

- Angular: proxy `BdsTooltipTrigger` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-topbar-app

- Angular: proxy `BdsTopbarApp` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `logo`
- Formularios: no
- Eventos: `(backClick)` → `void`; `(contextualMenuItemClick)` → `{ id: string; groupIndex: number; index: number; flatIndex: number }`; `(iconButtonClick)` → `void`; `(topbarNotificationClick)` → `void`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `barTitle` | `string` | `'Title header'` | Texto del título (tipos: title-actionables y arrow-back). Atributo HTML: `bar-title`. |
| `contextualGroups` | `ContextualGroup[] \| string` | `[]` | Items del menú contextual como array o JSON string. Máximo 5 items en total. |
| `icon` | `string` | `'add_box'` | Nombre del Material Icon para el ícono botón adicional |
| `inversed` | `boolean` | `false` | Estilo inverso: superficie oscura y texto/iconos claros (p. ej. sobre fondo oscuro en Storybook o en app). |
| `showBadge` | `boolean` | `true` | Muestra el badge/punto sobre el ícono de notificación |
| `showContextualMenu` | `boolean` | `true` | Muestra el ícono de menú contextual (tres puntos verticales) |
| `showIconButton` | `boolean` | `false` | Muestra un ícono botón adicional configurable |
| `showNotification` | `boolean` | `true` | Muestra el ícono de notificación |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `transparent` | `boolean` | `false` | Fondo transparente (sin color de fondo) |
| `type` | `TopbarAppType` | `'title-actionables'` | Tipo de topbar: 'title-actionables' \| 'logo' \| 'arrow-back' |

Tipos:

- `ContextualGroup` = `{ id?: string; items: ContextualItem[]; }`
- `ContextualItem` = `{ id?: string; label: string; icon?: string; url?: string; target?: string; onClick?: ($event: MouseEvent) => void; }`
- `TopbarAppType` = `'title-actionables' | 'logo' | 'arrow-back'`

### bds-tr

- Angular: proxy `BdsTr` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: `default`
- Formularios: no
- Eventos: ninguno

Sin props.

### bds-treeview

- Angular: proxy `BdsTreeview` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `data` | `TreeNode[]` | `[]` |  |
| `startCollapsed` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `TreeNode` = `{ label: string; type?: NodeType; children?: TreeNode[]; expanded?: boolean; }`
- `NodeType` = `'folder' | 'file' | 'none'`

### bds-treeview-item

- Angular: proxy `BdsTreeviewItem` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(toggle)` → `{ path: number[] }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `expandable` | `boolean` | `false` |  |
| `expanded` | `boolean` | `false` |  |
| `label` | `string` | — |  |
| `level` | `number` | `0` |  |
| `path` | `number[]` | `[]` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `type` | `'folder' \| 'file'\| 'none'` | `'folder'` |  |

### bds-typography

- Angular: proxy `BdsTypography` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: `default`
- Formularios: no
- Eventos: ninguno

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `inversed` | `boolean` | `false` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `variant` | `string` | `'body_md_medium'` |  |

### bds-upload

- Angular: proxy `BdsUpload` (importa `NgComponentsLibraryModule`)
- Shadow DOM: no
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(changeValue)` → `UploadFileData[]`; `(filesRejected)` → `File[]`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `acceptedFileTypes` | `FileTypeConfig[]` | `[     {       mimeType: 'image/*',       extensions: ['.png', '.jpg', '.jpeg', '.gif'],       description: 'Imágenes',     },   ]` |  |
| `description` | `string` | `'El archivo no debe tener más de 50 MB'` |  |
| `horizontal` | `boolean` | `false` |  |
| `inversed` | `boolean` | `false` |  |
| `multiple` | `boolean` | `false` |  |
| `text` | `string` | `'Importar archivo (.png .jpg .gif)'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `FileTypeConfig` = `{ mimeType: string; extensions: string[]; description?: string; }`
- `UploadFileData` = `{ name: string; type: string; size: number; base64: string | null; }`

### bds-upload-multiple

- Angular: proxy `BdsUploadMultiple` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(bdsFileRemove)` → `{ index: number }`; `(bdsFilesRejected)` → `{ maxFileSizeBytes: number; rejectedFiles: File[]; acceptedFiles: File[]; }`; `(bdsFilesSelected)` → `File[]`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `acceptedFileTypes` | `FileTypeConfig[]` | `[     { mimeType: 'image/*', extensions: ['.png', '.jpg', '.jpeg', '.gif'], description: 'Imágenes' },     {       mimeType: 'application/pdf',       extensions: ['.pdf'],       description: 'PDF',     },     {       mimeType:         'application/vnd.openxmlformats-officedocument.wordprocessingml.document',       extensions: ['.docx'],       description: 'Word',     },     {       mimeType: 'application/msword',       extensions: ['.doc'],       description: 'Word',     },     {       mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',       extensions: ['.xlsx'],       description: 'Excel',     },     {       mimeType: 'application/vnd.ms-excel',       extensions: ['.xls'],       description: 'Excel',     },     {       mimeType: 'video/*',       extensions: ['.mp4', '.mov', '.webm', '.mpeg', '.mpg', '.avi', '.mkv', '.m4v'],       description: 'Video',     },   ]` |  |
| `fileItems` | `string` | `'[]'` |  |
| `fileSizeExceededMessage` | `string` | `''` | Mensaje cuando uno o más archivos superan `maxFileSizeBytes`. Si está vacío, se usa un texto por defecto en español que incluye el límite formateado. Opcional: placeholder `{max}` con el límite legible (p. ej. `420 MB`). |
| `filesSummaryText` | `string` | `''` |  |
| `formatsHint` | `string` | `'Formatos permitidos: png. jpg. gif. mp4. mov. webm. doc. docx. xls. xlsx. No debe tener más de 500 MB.'` |  |
| `layout` | `'vertical' \| 'horizontal' \| 'tiny'` | `'vertical'` |  |
| `maxFileSizeBytes` | `number` | `0` | Tamaño máximo por archivo en bytes. `0` (o valor inválido) desactiva la validación en el componente. Ej.: 10 MB → `10485760`; 500 MB → `524288000`. |
| `moduleTitle` | `string` | `'Module title'` |  |
| `primaryLabel` | `string` | `'Importar archivo (png. jpg. gif)'` |  |
| `secondaryLabel` | `string` | `'El archivo no debe tener más de 500 MB'` |  |
| `selectButtonText` | `string` | `'Selecciona archivo'` |  |
| `showFilesSummary` | `boolean` | `true` |  |
| `showSecondaryLabel` | `boolean` | `true` |  |
| `state` | `'default' \| 'holding' \| 'success' \| 'disabled'` | `'default'` |  |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |
| `tinyLinkText` | `string` | `'Seleccionar archivo'` |  |
| `tinyPrimaryText` | `string` | `'Cargar'` |  |

Tipos:

- `FileTypeConfig` = `{ mimeType: string; extensions: string[]; description?: string; }`

### bds-website-vertical-navbar

- Angular: proxy `BdsWebsiteVerticalNavbar` (importa `NgComponentsLibraryModule`)
- Shadow DOM: sí
- Slots: ninguno (no proyecta contenido)
- Formularios: no
- Eventos: `(bdsWebsiteVerticalNavbarGroupToggle)` → `boolean`; `(bdsWebsiteVerticalNavbarLeafClick)` → `{ sectionIndex: number; label: string; href?: string }`; `(bdsWebsiteVerticalNavbarSectionToggle)` → `{ index: number; expanded: boolean }`; `(bdsWebsiteVerticalNavbarSubItemClick)` → `{ sectionIndex: number; subIndex: number; label: string; href?: string; }`

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `ariaLabelNav` | `string` | `'Navegación del sitio'` | `aria-label` del `<nav>`. |
| `device` | `'desktop' \| 'mobile'` | `'desktop'` |  |
| `groupCollapsible` | `boolean` | `true` | Ocultar el listado inferior al hacer clic en la categoría cuando hay ícono de colapso. |
| `groupIconText` | `string` | `'assignment'` | Nombre del icono Material para **`bds-glyphs`** (p. ej. `assignment`). Cadena vacía oculta el icono. |
| `groupTitle` | `string` | `'Group title'` | Texto de la cabecera del grupo (título de categoría). |
| `sections` | `string \| WebsiteVerticalNavSection[]` | `'[]'` | JSON array (`WebsiteVerticalNavSection[]`). |
| `showGroupHeader` | `boolean` | `true` | Muestra la cabecera de categoría (átomo · título del grupo del sitio). |
| `showSectionDividers` | `boolean` | `false` | Separador **entre** organismos navbar-block (no dentro del estado focused expandido). |
| `theme` | `BricksBrands` | tema activo (`bricks-theme`) |  |

Tipos:

- `WebsiteVerticalNavSection` = `{ label: string; href?: string; disabled?: boolean; expanded?: boolean; subItems?: WebsiteVerticalNavSubItem[]; }`
- `WebsiteVerticalNavSubItem` = `{ label: string; href?: string; disabled?: boolean; }`
