import { Route } from '@angular/router';

/**
 * Registro de las pantallas del POC (generadas con Figma MCP + agentes IA).
 *
 * Para añadir una pantalla:
 *  1. Crea su carpeta en `src/app/screens/<slug>/` con un componente standalone
 *     construido con componentes de Bricks (`NgComponentsLibraryModule`) y tokens
 *     (`@use 'tokens' as *;` en su SCSS).
 *  2. Añade una entrada a `SCREENS`. Con eso queda publicada en
 *     `/pantallas/<slug>` y listada en el índice `/pantallas`.
 *  3. Si el diseño trae su propio marco (header de dashboard, sidenav…), añade
 *     `layout: 'full'` para que se muestre sin el header de la app.
 *
 * Ejemplo:
 *
 *   {
 *     slug: 'login',
 *     title: 'Inicio de sesión',
 *     description: 'Formulario de acceso con correo y contraseña.',
 *     figmaUrl: 'https://www.figma.com/design/<fileKey>/<nombre>?node-id=<nodeId>',
 *     loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent),
 *   },
 */
export interface ScreenDefinition {
  /** Segmento de URL bajo `/pantallas` y nombre de la carpeta de la pantalla. */
  slug: string;
  /** Nombre visible en el índice y en el título de la pestaña. */
  title: string;
  /** Resumen de una línea para la tarjeta del índice. */
  description: string;
  /** Enlace al frame de Figma del que se generó la pantalla. */
  figmaUrl?: string;
  /**
   * `shell` (por defecto): dentro del layout de la app, con su header.
   * `full`: a pantalla completa, para diseños que traen su propio marco.
   */
  layout?: 'shell' | 'full';
  loadComponent: NonNullable<Route['loadComponent']>;
}

export const SCREENS: ScreenDefinition[] = [
  {
    slug: 'detalle-solicitud-ayu',
    title: 'Detalle de solicitud AYU',
    description: 'Datos generales de una solicitud en solo lectura, con adjuntos y acciones.',
    figmaUrl:
      'https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?node-id=11915-1922',
    layout: 'full',
    loadComponent: () =>
      import('./detalle-solicitud-ayu/detalle-solicitud-ayu.component').then(
        (m) => m.DetalleSolicitudAyuComponent,
      ),
  },
  {
    slug: 'nuevo-registro-programacion',
    title: 'Nuevo registro de programación',
    description:
      'Formulario de programación de ventas con datos preliminares, observaciones y aviso, dentro del marco de dashboard.',
    figmaUrl:
      'https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?node-id=3508-11271',
    layout: 'full',
    loadComponent: () =>
      import('./nuevo-registro-programacion/nuevo-registro-programacion.component').then(
        (m) => m.NuevoRegistroProgramacionComponent,
      ),
  },
  {
    slug: 'listado-estrategias',
    title: 'Listado de estrategias',
    description:
      'Pantalla de administración de traslados con pestañas, filtros, listado de estrategias en tabla y paginación.',
    figmaUrl:
      'https://www.figma.com/design/K2DOh9h4XIGbJtYmMT4Awc/%F0%9F%A7%B1-CC-Pacasmayo_V1--DISE%C3%91O-WIP-?m=auto&node-id=12004-2667&t=0Tp7g4891oyRYhsP-1',
    layout: 'full',
    loadComponent: () =>
      import('./listado-estrategias/listado-estrategias.component').then(
        (m) => m.ListadoEstrategiasComponent,
      ),
  },
];
