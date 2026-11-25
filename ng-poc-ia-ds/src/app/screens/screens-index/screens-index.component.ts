import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgComponentsLibraryModule } from '@bricks/ng-components';

import { ScreenDefinition, SCREENS } from '../screens.registry';

/** Índice de `/pantallas`: lista las pantallas registradas en `screens.registry.ts`. */
@Component({
  selector: 'app-screens-index',
  imports: [NgComponentsLibraryModule],
  templateUrl: './screens-index.component.html',
  styleUrl: './screens-index.component.scss',
})
export class ScreensIndexComponent {
  private readonly router = inject(Router);

  screens: ScreenDefinition[] = SCREENS;

  open(screen: ScreenDefinition): void {
    void this.router.navigate(['/pantallas', screen.slug]);
  }

  goHome(): void {
    void this.router.navigateByUrl('/');
  }
}
