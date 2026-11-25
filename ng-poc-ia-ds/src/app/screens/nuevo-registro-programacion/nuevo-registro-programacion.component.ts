import { Component, computed, ElementRef, OnInit, signal, viewChild } from '@angular/core';
import { NgComponentsLibraryModule } from '@bricks/ng-components';
import type { SidenavGroup } from '@bricks/stencil-library';

import { injectDevice } from '../../layout/device';

/**
 * Nuevo registro de programación, generada desde Figma (frame 3508:11271).
 * Ficha con decisiones, huecos y pendientes: docs/pantallas/nuevo-registro-programacion.md
 */
@Component({
  selector: 'app-nuevo-registro-programacion',
  imports: [NgComponentsLibraryModule],
  templateUrl: './nuevo-registro-programacion.component.html',
  styleUrl: './nuevo-registro-programacion.component.scss',
})
export class NuevoRegistroProgramacionComponent implements OnInit {
  private readonly device = injectDevice();
  private readonly sidenav = viewChild('sidenav', { read: ElementRef });

  readonly esEscritorio = computed(() => this.device() === 'desktop');
  readonly esMovil = computed(() => this.device() === 'mobile');

  readonly logo = 'images/nuevo-registro-programacion/pacaspro-logo.svg';
  readonly usuario = 'Ana Villavicencio';

  // `gl_document` y `gl_truck` son iconos propios de Bricks y el sidenav solo admite nombres de
  // Material: se usan los más cercanos (`description`, `local_shipping`).
  readonly navegacion: SidenavGroup[] = [
    {
      items: [
        { icon: 'home', text: 'Inicio', url: '#', isActive: true },
        { icon: 'description', text: 'Programación', url: '#' },
        { icon: 'inventory_2', text: 'Productos', url: '#' },
        { icon: 'local_shipping', text: 'Flete', url: '#' },
      ],
    },
  ];

  // bds-sidenav 1.4.6 arranca contraído aunque `defaultCollapsed` valga false: solo respeta el valor si
  // cambia después del primer render. Se parte de true y se pasa a false (ver docs/bricks-notas.md).
  readonly sidenavContraido = signal(true);

  readonly fechaNacimiento = new Date(2022, 9, 16);

  // El diseño no trae opciones: son de relleno (el Input Select pide más de una).
  readonly productos = [
    { value: 'granel', label: 'Cemento a granel' },
    { value: 'bolsa', label: 'Cemento en bolsa' },
  ];

  ngOnInit(): void {
    // Espera a que Stencil haya cargado y pintado el sidenav antes de cambiar la prop.
    void customElements.whenDefined('bds-sidenav').then(async () => {
      const sidenav = this.sidenav()?.nativeElement as HTMLBdsSidenavElement | undefined;
      await sidenav?.componentOnReady?.();
      this.sidenavContraido.set(false);
    });
  }

  /** En móvil abre o cierra el panel; en tablet y escritorio lo expande o contrae. */
  alternarSidenav(): void {
    const sidenav = this.sidenav()?.nativeElement as HTMLBdsSidenavElement | undefined;
    void sidenav?.toggleMobile();
  }

  abrirNotificaciones(): void {
    // Pendiente: el diseño no define qué hacen las notificaciones.
  }

  abrirConfiguracion(): void {
    // Pendiente: el diseño no define a dónde lleva «Configuración».
  }

  siguiente(): void {
    // Pendiente: el diseño no define qué hace «Siguiente» (validación ni destino).
  }
}
