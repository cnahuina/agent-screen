import { ComponentFixture, discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';

import { BEAT_MS, FlujoAnimadoComponent, READ_MS } from './flujo-animado.component';
import { FLOW_SCENES } from './flujo-animado.data';

describe('FlujoAnimadoComponent', () => {
  let fixture: ComponentFixture<FlujoAnimadoComponent>;
  let component: FlujoAnimadoComponent;
  let el: HTMLElement;

  const create = () => {
    fixture = TestBed.createComponent(FlujoAnimadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [FlujoAnimadoComponent] }).compileComponents();
  });

  it('should play the first scene with one mark per scene on the timeline', fakeAsync(() => {
    create();
    expect(el.querySelectorAll('.linea__marca').length).toBe(FLOW_SCENES.length);
    expect(el.querySelector('.relato__titulo')?.textContent).toContain(FLOW_SCENES[0].title);
    expect(el.querySelector('.paquete')).not.toBeNull();
    expect(component.playing()).toBeTrue();
    discardPeriodicTasks();
  }));

  it('should move to the next scene on its own when the current one ends', fakeAsync(() => {
    create();
    tick(BEAT_MS * FLOW_SCENES[0].moves.length + READ_MS);
    fixture.detectChanges();
    expect(component.index()).toBe(1);
    expect(el.querySelector('.relato__titulo')?.textContent).toContain(FLOW_SCENES[1].title);
    discardPeriodicTasks();
  }));

  it('should mark the decision outcomes as the scene advances', fakeAsync(() => {
    create();
    const i = FLOW_SCENES.findIndex((s) => s.id === 'decision-revision');
    component.goTo(i);
    fixture.detectChanges();
    expect(el.querySelectorAll('.salida--tomada').length).toBe(0);

    tick(BEAT_MS);
    fixture.detectChanges();
    expect(el.querySelectorAll('.salida--tomada').length).toBe(1);

    tick(BEAT_MS * 2);
    fixture.detectChanges();
    expect(el.querySelectorAll('.salida--tomada').length).toBe(2);
    discardPeriodicTasks();
  }));

  it('should pause, step with the arrow keys and stop at the last scene', fakeAsync(() => {
    create();
    component.togglePlay();
    expect(component.playing()).toBeFalse();

    const flujo = el.querySelector<HTMLElement>('.flujo')!;
    flujo.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(component.index()).toBe(1);
    tick(READ_MS * 3);
    expect(component.index()).toBe(1);

    component.goTo(FLOW_SCENES.length - 1);
    component.togglePlay();
    tick(BEAT_MS + READ_MS + 200);
    expect(component.index()).toBe(FLOW_SCENES.length - 1);
    expect(component.playing()).toBeFalse();
  }));
});
