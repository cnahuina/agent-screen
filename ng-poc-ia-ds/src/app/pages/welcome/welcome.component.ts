import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgComponentsLibraryModule } from '@bricks/ng-components';

import { BRICKS_DOCS_URL } from '../../app.constants';
import { injectDevice } from '../../layout/device';
import { SCREEN_REPORTS } from '../fabrica/fabrica.data';

interface Step {
  /** Nombre del icono de Material Icons. */
  icon: string;
  title: string;
  description: string;
}

// bds-hero 1.4.6 exige `mobile`, `tablet` y `desktop` aunque el tipo marque dos como opcionales.
const DESKTOP_IMAGE = { src: 'images/hero-bricks.svg', fit: 'cover', position: 'center' };
const TABLET_IMAGE = { src: 'images/hero-bricks-tablet.svg', fit: 'auto 100%', position: 'right center' };
const MOBILE_IMAGE = { src: 'images/hero-bricks-mobile.svg', fit: 'auto 200px', position: 'center bottom' };

@Component({
  selector: 'app-welcome',
  imports: [NgComponentsLibraryModule],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss',
})
export class WelcomeComponent {
  private readonly router = inject(Router);
  private readonly device = injectDevice();

  readonly hero = {
    headline: 'Bienvenido al POC de Bricks',
    subtitle: 'Pantallas de Figma a Angular con agentes IA',
    primaryText: 'Ver pantallas',
    secondaryText: 'Ver documentación',
  };

  /**
   * En escritorio el hero es «texto + imagen». Esa variante tiene alturas fijas que en tablet y
   * móvil no alcanzan para el contenido, así que ahí se usa la variante con imagen de fondo.
   */
  readonly isDesktop = computed(() => this.device() === 'desktop');

  /** Con fondo: en tablet `primary` mide 438 px; en móvil `secondary` crece con el contenido. */
  readonly compactVariant = computed(() => (this.device() === 'tablet' ? 'primary' : 'secondary'));

  readonly desktopImage = {
    alt: 'Muro de ladrillos con los colores de Bricks',
    mobile: DESKTOP_IMAGE,
    tablet: DESKTOP_IMAGE,
    desktop: DESKTOP_IMAGE,
  };

  /** Fondo decorativo: franja inferior en móvil y franja derecha en tablet. */
  readonly compactImage = { mobile: MOBILE_IMAGE, tablet: TABLET_IMAGE, desktop: TABLET_IMAGE };

  readonly steps: Step[] = [
    {
      icon: 'design_services',
      title: 'Diseña en Figma',
      description: 'El MCP de Figma lee el diseño con sus componentes y variables.',
    },
    {
      icon: 'widgets',
      title: 'Compón con Bricks',
      description: 'Cada pantalla se arma con los componentes y tokens del Design System.',
    },
    {
      icon: 'smart_toy',
      title: 'Genera con agentes IA',
      description: 'Los agentes convierten el diseño en pantallas Angular listas para revisar.',
    },
  ];

  /** Informe de la última pantalla generada, para el resumen de la Fábrica. */
  readonly ultimo = SCREEN_REPORTS[SCREEN_REPORTS.length - 1];

  openFabrica(): void {
    void this.router.navigateByUrl('/fabrica');
  }

  openScreens(): void {
    void this.router.navigateByUrl('/pantallas');
  }

  openDocs(): void {
    window.open(BRICKS_DOCS_URL, '_blank', 'noopener');
  }
}
