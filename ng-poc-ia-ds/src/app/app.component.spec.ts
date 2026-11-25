import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the welcome screen inside the shell on "/"', async () => {
    const harness = await RouterTestingHarness.create('/');
    const el = harness.routeNativeElement as HTMLElement;

    expect(el.querySelector('bds-header')).not.toBeNull();
    expect(el.querySelector('app-welcome bds-hero')).not.toBeNull();
  });

  it('should render the screens index on "/pantallas"', async () => {
    const harness = await RouterTestingHarness.create('/pantallas');
    const el = harness.routeNativeElement as HTMLElement;

    expect(el.querySelector('app-screens-index')).not.toBeNull();
  });

  it('should render the screen factory with the architecture and each screen report', async () => {
    const harness = await RouterTestingHarness.create('/fabrica');
    const el = harness.routeNativeElement as HTMLElement;

    expect(el.querySelector('app-fabrica #arquitectura')).not.toBeNull();
    expect(el.querySelectorAll('app-fabrica .nodo').length).toBe(5);
    expect(el.querySelector('app-fabrica .informe__nombre')?.textContent).toContain('Detalle de solicitud AYU');
  });

  it('should render full-page screens without the app shell', async () => {
    const harness = await RouterTestingHarness.create('/pantallas/detalle-solicitud-ayu');
    const el = harness.routeNativeElement as HTMLElement;

    expect(el.querySelector('app-shell')).toBeNull();
    expect(el.tagName.toLowerCase()).toBe('app-detalle-solicitud-ayu');
  });

  it('should render the not-found page on unknown routes', async () => {
    const harness = await RouterTestingHarness.create('/ruta-que-no-existe');
    const el = harness.routeNativeElement as HTMLElement;

    expect(el.querySelector('app-not-found bds-empty-state')).not.toBeNull();
  });
});
