import { Component, computed, ElementRef, OnInit, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgComponentsLibraryModule } from '@bricks/ng-components';
import type { SidenavGroup } from '@bricks/stencil-library';

import { injectDevice } from '../../layout/device';

export interface PersonaContacto {
  nombre: string;
  correo: string;
}

export interface EstrategiaRow {
  id: string;
  ceco: string;
  descripcion: string;
  sociedad: string;
  coordinador: PersonaContacto;
  liberador1: PersonaContacto;
  liberador2: PersonaContacto;
  seleccionado: boolean;
}

/**
 * Pantalla «Listado de estrategias» (Administrador / Traslados),
 * generada desde Figma (frame 12004:2667 en 🧱 CC-Pacasmayo_V1--DISEÑO-WIP-).
 * Ficha: docs/pantallas/listado-estrategias.md
 */
@Component({
  selector: 'app-listado-estrategias',
  imports: [NgComponentsLibraryModule, FormsModule],
  templateUrl: './listado-estrategias.component.html',
  styleUrl: './listado-estrategias.component.scss',
})
export class ListadoEstrategiasComponent implements OnInit {
  private readonly device = injectDevice();
  private readonly sidenav = viewChild('sidenav', { read: ElementRef });

  readonly esEscritorio = computed(() => this.device() === 'desktop');
  readonly esMovil = computed(() => this.device() === 'mobile');

  readonly logo = 'images/listado-estrategias/logo-pacasmayo.svg';
  readonly usuario = 'Brian Silva';

  readonly pestanas = [
    'Administración General',
    'Traslados',
    'API & APG',
    'Liberación',
    'Reporte usuario',
    'Datos maestros',
  ];
  readonly indicePestanaActiva = signal(1); // 'Traslados' es la activa en el diseño

  readonly chips = [
    'Estrategias',
    'Cuentas sensibles',
    'Meses anteriores',
    'Mes actual',
    'Importe',
  ];
  readonly chipActivo = signal('Estrategias');

  busquedaCeCo = signal('');

  readonly opcionesMostrar = [
    { value: '10', label: '10' },
    { value: '25', label: '25' },
    { value: '50', label: '50' },
  ];
  readonly mostrarCantidad = signal('10');
  readonly paginaActual = signal(1);
  readonly totalPaginas = 5;

  readonly navegacion: SidenavGroup[] = [
    {
      items: [
        { icon: 'home', text: 'Inicio', url: '#', isActive: true },
        { icon: 'home', text: 'Traslados', url: '#' },
        { icon: 'home', text: 'Operaciones', url: '#' },
        { icon: 'home', text: 'Reportes', url: '#' },
      ],
    },
  ];

  readonly sidenavContraido = signal(true);

  readonly estrategias = signal<EstrategiaRow[]>([
    {
      id: '1',
      ceco: '12GCA20001',
      descripcion: 'Ventas',
      sociedad: 'DINO',
      coordinador: { nombre: 'Katherine Mantilla', correo: 'kmantilla@.dino.com.pe' },
      liberador1: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      liberador2: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      seleccionado: false,
    },
    {
      id: '2',
      ceco: '12GCA20001',
      descripcion: 'Ventas',
      sociedad: 'DINO',
      coordinador: { nombre: 'Katherine Mantilla', correo: 'kmantilla@.dino.com.pe' },
      liberador1: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      liberador2: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      seleccionado: false,
    },
    {
      id: '3',
      ceco: '12GCA20001',
      descripcion: 'Ventas',
      sociedad: 'DINO',
      coordinador: { nombre: 'Katherine Mantilla', correo: 'kmantilla@.dino.com.pe' },
      liberador1: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      liberador2: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      seleccionado: false,
    },
    {
      id: '4',
      ceco: '12GCA20001',
      descripcion: 'Ventas',
      sociedad: 'DINO',
      coordinador: { nombre: 'Katherine Mantilla', correo: 'kmantilla@.dino.com.pe' },
      liberador1: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      liberador2: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      seleccionado: false,
    },
    {
      id: '5',
      ceco: '12GCA20001',
      descripcion: 'Ventas',
      sociedad: 'DINO',
      coordinador: { nombre: 'Katherine Mantilla', correo: 'kmantilla@.dino.com.pe' },
      liberador1: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      liberador2: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      seleccionado: false,
    },
    {
      id: '6',
      ceco: '12GCA20001',
      descripcion: 'Ventas',
      sociedad: 'DINO',
      coordinador: { nombre: 'Katherine Mantilla', correo: 'kmantilla@.dino.com.pe' },
      liberador1: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      liberador2: { nombre: 'Presby García', correo: 'pgarcia@cpsaa.com.pe' },
      seleccionado: false,
    },
  ]);

  readonly todosSeleccionados = computed(() => {
    const list = this.estrategias();
    return list.length > 0 && list.every((e) => e.seleccionado);
  });

  ngOnInit(): void {
    // Sidenav inicia contraído como en el diseño (54 px)
    this.sidenavContraido.set(true);
  }

  alternarSidenav(): void {
    const sidenav = this.sidenav()?.nativeElement as HTMLBdsSidenavElement | undefined;
    void sidenav?.toggleMobile();
  }

  seleccionarPestana(indice: number): void {
    this.indicePestanaActiva.set(indice);
  }

  seleccionarChip(chip: string): void {
    this.chipActivo.set(chip);
  }

  onBusquedaChange(event: unknown): void {
    const ev = event as { detail?: string };
    this.busquedaCeCo.set(ev.detail ?? (typeof event === 'string' ? event : ''));
  }

  limpiarFiltros(): void {
    this.busquedaCeCo.set('');
  }

  alternarTodos(event: unknown): void {
    const ev = event as { detail?: { checked: boolean }; checked?: boolean };
    const checked = ev?.detail ? ev.detail.checked : (ev?.checked ?? Boolean(event));
    this.estrategias.update((items) => items.map((i) => ({ ...i, seleccionado: checked })));
  }

  alternarFila(id: string, event: unknown): void {
    const ev = event as { detail?: { checked: boolean }; checked?: boolean };
    const checked = ev?.detail ? ev.detail.checked : (ev?.checked ?? Boolean(event));
    this.estrategias.update((items) =>
      items.map((i) => (i.id === id ? { ...i, seleccionado: checked } : i)),
    );
  }

  onMostrarCantidadChange(event: unknown): void {
    const ev = event as { detail?: { value: string } };
    if (ev.detail?.value) {
      this.mostrarCantidad.set(ev.detail.value);
    }
  }

  ordenar(columna: string): void {
    // Pendiente: el diseño define ordenamiento visual sin endpoint
  }

  verDetalle(row: EstrategiaRow): void {
    // Pendiente: enlace a detalle de CeCo
  }

  cambiarPagina(event: unknown): void {
    const ev = event as { detail?: number };
    const pagina = typeof event === 'number' ? event : (ev.detail ?? 1);
    this.paginaActual.set(pagina);
  }

  paginaAnterior(): void {
    if (this.paginaActual() > 1) {
      this.paginaActual.update((p) => p - 1);
    }
  }

  paginaSiguiente(): void {
    if (this.paginaActual() < this.totalPaginas) {
      this.paginaActual.update((p) => p + 1);
    }
  }

  nuevo(): void {
    // Pendiente: acción Nuevo
  }

  eliminar(): void {
    // Pendiente: acción Eliminar
  }

  exportar(): void {
    // Pendiente: acción Exportar
  }

  cargaMasiva(): void {
    // Pendiente: acción Carga masiva
  }

  abrirNotificaciones(): void {
    // Pendiente: acción notificaciones
  }
}
