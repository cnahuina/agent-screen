import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevoRegistroProgramacionComponent } from './nuevo-registro-programacion.component';

describe('NuevoRegistroProgramacionComponent', () => {
  let fixture: ComponentFixture<NuevoRegistroProgramacionComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NuevoRegistroProgramacionComponent] }).compileComponents();
    fixture = TestBed.createComponent(NuevoRegistroProgramacionComponent);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the texts of the design', () => {
    const text = el.textContent ?? '';
    for (const expected of [
      'Nuevo registro de programación',
      '¡Bienvenido al sistema de programación de ventas!',
      'Datos preliminares',
      '¿Repetir programación?',
      'Observaciones',
    ]) {
      expect(text).toContain(expected);
    }
    expect(el.querySelector('bds-alert')?.getAttribute('description')).toContain('Recueda que');
    expect(el.querySelector('bds-button')?.getAttribute('text')).toBe('Siguiente');
  });

  it('should trigger the actions', () => {
    const c = fixture.componentInstance;
    const siguiente = spyOn(c, 'siguiente');
    const notificaciones = spyOn(c, 'abrirNotificaciones');
    (el.querySelector('bds-button') as HTMLElement).click();
    expect(siguiente).toHaveBeenCalled();
    (el.querySelector('.marco__notificaciones bds-icon-button') as HTMLElement).click();
    expect(notificaciones).toHaveBeenCalled();
  });
});
