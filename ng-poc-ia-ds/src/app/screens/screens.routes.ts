import { Route, Routes } from '@angular/router';

import { APP_NAME } from '../app.constants';
import { ScreenDefinition, SCREENS } from './screens.registry';

const toRoute = ({ slug, title, loadComponent }: ScreenDefinition): Route => ({
  path: slug,
  title: `${title} | ${APP_NAME}`,
  loadComponent,
});

/** Rutas bajo `/pantallas` dentro del layout de la app: el índice y las pantallas `layout: 'shell'`. */
export const SCREENS_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: `Pantallas | ${APP_NAME}`,
    loadComponent: () =>
      import('./screens-index/screens-index.component').then((m) => m.ScreensIndexComponent),
  },
  ...SCREENS.filter((screen) => screen.layout !== 'full').map(toRoute),
];

/** Pantallas `layout: 'full'`: rutas de primer nivel, fuera del layout de la app. */
export const FULL_PAGE_SCREEN_ROUTES: Routes = SCREENS.filter((screen) => screen.layout === 'full').map(
  (screen) => ({ ...toRoute(screen), path: `pantallas/${screen.slug}` }),
);
