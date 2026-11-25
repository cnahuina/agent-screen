import { Routes } from '@angular/router';

import { APP_NAME } from './app.constants';
import { ShellComponent } from './layout/shell/shell.component';
import { FULL_PAGE_SCREEN_ROUTES, SCREENS_ROUTES } from './screens/screens.routes';

export const routes: Routes = [
  // Pantallas con su propio marco (header de dashboard, sidenav…): sin el layout de la app.
  // Van primero para que no las capture la ruta del layout.
  ...FULL_PAGE_SCREEN_ROUTES,
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: `Bienvenida | ${APP_NAME}`,
        loadComponent: () =>
          import('./pages/welcome/welcome.component').then((m) => m.WelcomeComponent),
      },
      {
        // Arquitectura agéntica e informe de cada pantalla generada.
        path: 'fabrica',
        title: `Fábrica de pantallas | ${APP_NAME}`,
        loadComponent: () => import('./pages/fabrica/fabrica.component').then((m) => m.FabricaComponent),
      },
      {
        // Pantallas del POC: se registran en screens/screens.registry.ts
        path: 'pantallas',
        children: SCREENS_ROUTES,
      },
      {
        path: '**',
        title: `Página no encontrada | ${APP_NAME}`,
        loadComponent: () =>
          import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
      },
    ],
  },
];
