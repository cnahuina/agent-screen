import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoEstrategiasComponent } from './listado-estrategias.component';

describe('ListadoEstrategiasComponent', () => {
  let fixture: ComponentFixture<ListadoEstrategiasComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ListadoEstrategiasComponent] }).compileComponents();
    fixture = TestBed.createComponent(ListadoEstrategiasComponent);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the texts of the design', () => {
    const text = el.textContent ?? '';
    for (const expected of [
      'Administrador',
      'Administración General',
      'Traslados',
      'API & APG',
      'Liberación',
      'Reporte usuario',
      'Datos maestros',
      'Estrategias',
      'Cuentas sensibles',
      'Listado de estrategias',
      'CeCo',
      'Descripción',
      'Sociedad',
      'Coordinador',
      'Liberador 1',
      'Liberador 2',
      '12GCA20001',
      'Ventas',
      'DINO',
      'Katherine Mantilla',
      'Presby García',
      'Mostrar',
      'Mostrando de 1 a 10 de 400',
    ]) {
      expect(text).toContain(expected);
    }
  });

  it('should allow filtering and toggling checkboxes', () => {
    const comp = fixture.componentInstance;
    expect(comp.todosSeleccionados()).toBeFalse();

    comp.alternarTodos({ checked: true });
    expect(comp.todosSeleccionados()).toBeTrue();

    comp.alternarFila('1', { checked: false });
    expect(comp.todosSeleccionados()).toBeFalse();

    comp.limpiarFiltros();
    expect(comp.busquedaCeCo()).toBe('');
  });

  it('should handle pagination and chip selection', () => {
    const comp = fixture.componentInstance;
    comp.seleccionarChip('Cuentas sensibles');
    expect(comp.chipActivo()).toBe('Cuentas sensibles');

    comp.cambiarPagina(2);
    expect(comp.paginaActual()).toBe(2);

    comp.paginaAnterior();
    expect(comp.paginaActual()).toBe(1);

    comp.paginaSiguiente();
    expect(comp.paginaActual()).toBe(2);
  });
});
