import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { DetalleSolicitudAyuComponent } from './detalle-solicitud-ayu.component';

describe('DetalleSolicitudAyuComponent', () => {
  let fixture: ComponentFixture<DetalleSolicitudAyuComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleSolicitudAyuComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleSolicitudAyuComponent);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the texts of the design', () => {
    const text = el.textContent ?? '';
    for (const expected of [
      'Detalle de solicitud',
      'Solicitud ABC123',
      'Datos generales',
      'Usuario',
      'Bruno Rengifo Flores',
      'Fecha de la solicitud',
      '23/05/2025',
      'Hora de contacto',
      'Mañana/tarde',
      'Descripción',
      'Adjuntos',
    ]) {
      expect(text).toContain(expected);
    }
    expect(el.querySelectorAll('.campo').length).toBe(9);
    expect(el.querySelectorAll('.adjunto').length).toBe(3);
  });

  it('should render the Bricks components mapped from Code Connect', () => {
    expect(el.querySelector('bds-header')).not.toBeNull();
    expect(el.querySelector('bds-sidenav')).not.toBeNull();
    expect(el.querySelector('bds-breadcrumbs')).not.toBeNull();
    expect(el.querySelector('bds-tag')?.getAttribute('text')).toBe('Pendiente');
    expect([...el.querySelectorAll('bds-tab')].map((tab) => tab.getAttribute('label'))).toEqual([
      'Datos generales',
      'Solución',
    ]);
  });

  it('should keep "Enviar solución" disabled, as in the design', () => {
    const button = el.querySelector<HTMLBdsButtonElement>('.cabecera-detalle bds-button');
    expect(button?.disabled).toBeTrue();
  });

  it('should show the Bricks empty state in the "Solución" tab', () => {
    const panels = el.querySelectorAll('bds-tab-panel');
    expect(panels.length).toBe(2);
    expect(panels[1].querySelector('bds-empty-state')?.getAttribute('headline')).toBe(
      'Aún no hay una solución registrada',
    );
  });

  it('should go back to the screens index from the back arrow', () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigateByUrl').and.resolveTo(true);

    el.querySelector<HTMLElement>('bds-icon-button.cabecera-pagina__atras')?.click();

    expect(navigate).toHaveBeenCalledWith('/pantallas');
  });

  it('should toggle the sidenav from the header menu', () => {
    const sidenav = el.querySelector('bds-sidenav') as HTMLBdsSidenavElement;
    const toggle = jasmine.createSpy('toggleMobile').and.resolveTo();
    Object.defineProperty(sidenav, 'toggleMobile', { value: toggle });

    el.querySelector('bds-header')?.dispatchEvent(new CustomEvent('pressMenu'));

    expect(toggle).toHaveBeenCalled();
  });
});
