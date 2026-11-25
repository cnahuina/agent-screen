import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { ScreenDefinition } from '../screens.registry';
import { ScreensIndexComponent } from './screens-index.component';

@Component({ template: '' })
class DummyScreenComponent {}

const SAMPLE: ScreenDefinition[] = [
  {
    slug: 'login',
    title: 'Inicio de sesión',
    description: 'Formulario de acceso.',
    figmaUrl: 'https://www.figma.com/design/abc/demo?node-id=1-2',
    loadComponent: () => Promise.resolve(DummyScreenComponent),
  },
  {
    slug: 'perfil',
    title: 'Perfil',
    description: 'Datos del usuario.',
    loadComponent: () => Promise.resolve(DummyScreenComponent),
  },
];

describe('ScreensIndexComponent', () => {
  let fixture: ComponentFixture<ScreensIndexComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreensIndexComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreensIndexComponent);
    el = fixture.nativeElement as HTMLElement;
  });

  it('should show the empty state when no screens are registered', () => {
    fixture.componentInstance.screens = [];
    fixture.detectChanges();

    expect(el.querySelector('bds-empty-state')).not.toBeNull();
    expect(el.querySelector('.screens__list')).toBeNull();
  });

  it('should list one card per registered screen', () => {
    fixture.componentInstance.screens = SAMPLE;
    fixture.detectChanges();

    const titles = [...el.querySelectorAll('.screens__card-title')].map((t) => t.textContent);
    expect(titles).toEqual(['Inicio de sesión', 'Perfil']);
    expect(el.querySelector('bds-empty-state')).toBeNull();
    // El enlace a Figma solo aparece en las pantallas que lo declaran.
    expect(el.querySelectorAll('bds-link').length).toBe(1);
  });

  it('should navigate to the screen when its button is clicked', () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    fixture.componentInstance.screens = SAMPLE;
    fixture.detectChanges();

    el.querySelectorAll<HTMLElement>('bds-button')[1].click();

    expect(navigate).toHaveBeenCalledWith(['/pantallas', 'perfil']);
  });
});
