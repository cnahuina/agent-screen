import { Component, computed, ElementRef, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { NgComponentsLibraryModule } from '@bricks/ng-components';
import type { SidenavGroup } from '@bricks/stencil-library';

import { injectDevice } from '../../layout/device';

interface Campo {
  etiqueta: string;
  valor: string;
  /** `doble`: media fila en escritorio; `simple`: un cuarto de fila. */
  ancho: 'doble' | 'simple';
}

interface Adjunto {
  nombre: string;
  peso: string;
}

const IMAGES = 'images/detalle-solicitud-ayu';

/**
 * Detalle de solicitud AYU, generada desde Figma (frame 11915:1922).
 * Ficha con decisiones, huecos y pendientes: docs/pantallas/detalle-solicitud-ayu.md
 */
@Component({
  selector: 'app-detalle-solicitud-ayu',
  imports: [NgComponentsLibraryModule],
  templateUrl: './detalle-solicitud-ayu.component.html',
  styleUrl: './detalle-solicitud-ayu.component.scss',
})
export class DetalleSolicitudAyuComponent {
  private readonly router = inject(Router);
  private readonly device = injectDevice();
  private readonly sidenav = viewChild('sidenav', { read: ElementRef });

  readonly esEscritorio = computed(() => this.device() === 'desktop');
  readonly esMovil = computed(() => this.device() === 'mobile');

  // Adaptación propuesta (Figma solo tiene escritorio): ver la ficha de la pantalla.
  readonly varianteTitulo = computed(
    () => ({ desktop: 'title_desktop_sm', tablet: 'title_tablet_sm', mobile: 'title_mobile_sm' })[this.device()],
  );
  readonly direccionPestanas = computed(() => (this.esEscritorio() ? 'vertical' : 'horizontal'));
  /** `bds-button` solo aplica `width` si es una cadena. */
  readonly anchoBotonPie = computed(() => (this.esMovil() ? 'full' : '160'));
  readonly anchoBotonCabecera = computed(() => (this.esMovil() ? 'full' : 0));

  readonly logo = `${IMAGES}/logo-construye-experto.svg`;
  readonly iconoAmpliar = `${IMAGES}/icon-expanded-area.svg`;
  readonly usuario = 'Ana Villavicencio';

  // El diseño trae 10 opciones de relleno, todas con el icono `home` y sin etiqueta; la 2.ª activa.
  // `bds-sidenav` exige `text`, y un grupo por opción dibuja los separadores entre ellas.
  readonly navegacion: SidenavGroup[] = Array.from({ length: 10 }, (_, i) => ({
    items: [{ icon: 'home', text: `Opción ${i + 1}`, url: '#', isActive: i === 1 }],
  }));

  // Pendiente: destino real de «Solicitudes AYU». Mientras tanto, el índice del POC.
  readonly migas = [
    { page: 'Solicitudes AYU', href: '/pantallas' },
    { page: 'Detalle de solicitud', href: '' },
  ];

  readonly campos: Campo[] = [
    { etiqueta: 'Usuario', valor: 'Bruno Rengifo Flores', ancho: 'doble' },
    { etiqueta: 'Fecha de la solicitud', valor: '23/05/2025', ancho: 'doble' },
    { etiqueta: 'Ciudad', valor: 'Cajamarca', ancho: 'doble' },
    { etiqueta: 'Distrito de obra', valor: 'San Juan y Cospán', ancho: 'doble' },
    { etiqueta: 'Tipo de proyecto', valor: 'Zapatas y columnas', ancho: 'doble' },
    { etiqueta: 'Forma de contacto', valor: 'Whatsapp', ancho: 'simple' },
    { etiqueta: 'Hora de contacto', valor: 'Mañana/tarde', ancho: 'simple' },
  ];

  readonly descripcion =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

  readonly adjuntos: Adjunto[] = [
    { nombre: 'filename.doc', peso: '0 KB' },
    { nombre: 'filename.doc', peso: '0 KB' },
    { nombre: 'filename.doc', peso: '0 KB' },
  ];

  /** En móvil abre o cierra el panel; en tablet y escritorio lo expande o contrae. */
  alternarSidenav(): void {
    const sidenav = this.sidenav()?.nativeElement as HTMLBdsSidenavElement | undefined;
    void sidenav?.toggleMobile();
  }

  /** Decisión del POC: la pantalla va a pantalla completa y esta es la única salida al índice. */
  regresar(): void {
    void this.router.navigateByUrl('/pantallas');
  }

  abrirNotificaciones(): void {
    // Pendiente: el diseño no define qué hacen las notificaciones.
  }

  descargar(adjunto: Adjunto): void {
    // Pendiente: los adjuntos del diseño son de ejemplo y no tienen archivo.
    void adjunto;
  }

  cancelar(): void {
    // Pendiente: el diseño no define qué hace «Cancelar».
  }

  guardar(): void {
    // Pendiente: el diseño no define qué hace «Guardar» (los campos son de solo lectura).
  }
}
