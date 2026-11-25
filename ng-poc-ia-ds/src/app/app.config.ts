import {
  ApplicationConfig,
  importProvidersFrom,
  inject,
  provideAppInitializer,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { NgComponentsLibraryModule } from '@bricks/ng-components';

import { AppInitializerService } from './app-initializer.service';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    importProvidersFrom(NgComponentsLibraryModule),
    provideAppInitializer(() => inject(AppInitializerService).initializeApp()),
  ],
};
