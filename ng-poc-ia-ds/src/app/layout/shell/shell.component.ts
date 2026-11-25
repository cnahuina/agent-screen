import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgComponentsLibraryModule } from '@bricks/ng-components';

interface NavItem {
  label: string;
  path: string;
  /** true: solo activo en la ruta exacta; false: también en sus rutas hijas. */
  exact: boolean;
}

/** Layout base: header de Bricks con la navegación principal y el contenido de la ruta. */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgComponentsLibraryModule],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  private readonly router = inject(Router);

  readonly navItems: NavItem[] = [
    { label: 'Inicio', path: '/', exact: true },
    { label: 'Fábrica', path: '/fabrica', exact: false },
    { label: 'Pantallas', path: '/pantallas', exact: false },
  ];

  /** Menú desplegable para los anchos en los que bds-header oculta sus items. */
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  navigate(path: string): void {
    void this.router.navigateByUrl(path);
  }
}
