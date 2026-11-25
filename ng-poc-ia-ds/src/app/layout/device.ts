import { DestroyRef, inject, Signal, signal } from '@angular/core';

/** Breakpoints de Bricks: coinciden con los tokens `$breakpoint-md` y `$breakpoint-lg`. */
export const BREAKPOINT_MD = 768;
export const BREAKPOINT_LG = 1280;

export type Device = 'mobile' | 'tablet' | 'desktop';

/**
 * Dispositivo actual según la rejilla de Bricks, actualizado al cambiar el ancho de la ventana.
 * Solo para lo que CSS no puede resolver, como cambiar props de un componente por breakpoint.
 * Debe llamarse en un contexto de inyección (inicializador de campo o constructor).
 */
export function injectDevice(): Signal<Device> {
  const tablet = window.matchMedia(`(min-width: ${BREAKPOINT_MD}px)`);
  const desktop = window.matchMedia(`(min-width: ${BREAKPOINT_LG}px)`);
  const read = (): Device => (desktop.matches ? 'desktop' : tablet.matches ? 'tablet' : 'mobile');

  const device = signal(read());
  const update = () => device.set(read());
  tablet.addEventListener('change', update);
  desktop.addEventListener('change', update);
  inject(DestroyRef).onDestroy(() => {
    tablet.removeEventListener('change', update);
    desktop.removeEventListener('change', update);
  });

  return device.asReadonly();
}
