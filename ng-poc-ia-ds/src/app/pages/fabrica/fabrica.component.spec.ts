import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FabricaComponent } from './fabrica.component';
import { ScreenReport, STAGES } from './fabrica.data';

describe('FabricaComponent', () => {
  let fixture: ComponentFixture<FabricaComponent>;
  let component: FabricaComponent;
  let el: HTMLElement;

  const tabs = () => [...el.querySelectorAll<HTMLButtonElement>('.nodo')];
  const panelTitle = () => el.querySelector('.detalle__nombre')?.textContent ?? '';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FabricaComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(FabricaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should show one tab per stage with the first one selected', () => {
    expect(tabs().length).toBe(STAGES.length);
    expect(tabs()[0].getAttribute('aria-selected')).toBe('true');
    expect(panelTitle()).toContain('figma-analyst');
  });

  it('should show the detail of the stage that is clicked', () => {
    tabs()[1].click();
    fixture.detectChanges();

    expect(tabs()[1].getAttribute('aria-selected')).toBe('true');
    expect(panelTitle()).toContain('bricks-mapper');
    expect(el.querySelector('.detalle__extras')?.textContent).toContain('Medición');
  });

  it('should move between stages with the arrow keys', () => {
    tabs()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(component.selected()).toBe(1);

    tabs()[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }));
    fixture.detectChanges();
    expect(component.selected()).toBe(STAGES.length - 1);
  });

  it('should walk through every stage and stop at the end of the tour', fakeAsync(() => {
    component.toggleTour();
    expect(component.touring()).toBeTrue();

    tick(3500 * (STAGES.length - 1));
    expect(component.selected()).toBe(STAGES.length - 1);

    tick(3500);
    expect(component.touring()).toBeFalse();
  }));

  it('should filter the sources of truth to the selected stage', () => {
    component.select(0);
    component.setSourceFilter('etapa');
    fixture.detectChanges();

    expect(el.querySelectorAll('#arquitectura .tabla tbody tr').length).toBe(STAGES[0].sources.length);
  });

  it('should keep each report summary visible and its detail inside a collapsible accordion', () => {
    const report = el.querySelector('.informe');
    expect(report?.querySelector('.informe__nombre')?.textContent).toContain('Detalle de solicitud AYU');
    expect(report?.querySelectorAll(':scope > .cifras .cifra').length).toBe(5);

    const accordion = report?.querySelector('bds-accordion.informe__detalle');
    expect(accordion?.getAttribute('text')).toContain('cobertura, tiempos');
    expect(accordion?.querySelector('.informe__cuerpo bds-progress-bar')).not.toBeNull();
    expect(accordion?.querySelectorAll('.sugerencia').length).toBeGreaterThan(0);
  });

  it('should open the animated flow in a Bricks modal and close it with Escape', () => {
    const modal = el.querySelector('bds-modal');
    expect(el.querySelector('app-flujo-animado')).toBeNull();

    component.openFlow();
    fixture.detectChanges();
    expect(modal?.open).toBeTrue();
    expect(el.querySelector('app-flujo-animado .flujo')).not.toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(component.flowOpen()).toBeFalse();
    expect(el.querySelector('app-flujo-animado')).toBeNull();
  });

  it('should report the Claude model, the tokens spent and the suggestions about Claude', () => {
    const report = el.querySelector('.informe')!;
    expect(report.querySelector('.cifras')?.textContent).toContain('98,6 M');
    expect(report.querySelector('.cifras')?.textContent).toContain('Claude Opus 5.5');
    expect(report.querySelector('.modelo code')?.textContent).toBe('claude-opus-5-5');

    const footer = report.querySelector('.tabla--tokens tfoot')?.textContent ?? '';
    expect(footer).toContain('383');
    expect(footer).toContain('420 k');

    const claude = report.querySelectorAll('.sugerencias--claude .sugerencia');
    expect(claude.length).toBeGreaterThan(0);
    expect(report.querySelector('.sugerencias:not(.sugerencias--claude)')?.textContent).not.toContain('Claude');
  });

  it('should group the Antigravity suggestions of a report with the agent platform ones', () => {
    const report = {
      suggestions: [
        { area: 'Bricks', title: 'A', text: '' },
        { area: 'Antigravity', title: 'B', text: '' },
      ],
    } as ScreenReport;

    expect(component.suggestionsFor(report, true).map((s) => s.title)).toEqual(['B']);
    expect(component.suggestionsFor(report, false).map((s) => s.title)).toEqual(['A']);
    expect(component.platformOf(report)).toBe('Antigravity');
    expect(component.tagVariant('Antigravity')).toBe('warning');
    expect(el.querySelector('.sugerencias--claude')?.previousElementSibling?.textContent).toContain('uso de Claude');
  });

  it('should show the Claude model of each stage and which suggestions are already applied', () => {
    component.select(0);
    fixture.detectChanges();
    expect(el.querySelector('.modelo-etapa')?.textContent).toContain('Sonnet');
    component.select(1);
    fixture.detectChanges();
    expect(el.querySelector('.modelo-etapa')?.textContent).toContain('Opus');

    expect(el.querySelectorAll('.sugerencias--claude .sugerencia__aplicada').length).toBe(6);
  });
});
