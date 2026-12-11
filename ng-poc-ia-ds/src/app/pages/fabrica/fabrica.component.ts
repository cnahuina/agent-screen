import { Component, computed, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgComponentsLibraryModule } from '@bricks/ng-components';

import { FlujoAnimadoComponent } from './flujo-animado/flujo-animado.component';
import { SCREEN_REPORTS, ScreenReport, Source, SOURCES, STAGES, Suggestion, TokenUsage } from './fabrica.data';

/** Escala de la gráfica de tiempos: 20 minutos llenan la barra. */
const TIME_SCALE_MINUTES = 20;
/** Tiempo que cada etapa queda seleccionada al recorrer el flujo. */
const TOUR_STEP_MS = 3500;
/** Las sugerencias de estas áreas tratan de la plataforma de agentes, no del producto. */
const isPlatformArea = (area: string): boolean => area === 'Claude' || area === 'Antigravity';

@Component({
  selector: 'app-fabrica',
  imports: [NgComponentsLibraryModule, RouterLink, FlujoAnimadoComponent],
  host: { '(document:keydown.escape)': 'closeFlow()' },
  templateUrl: './fabrica.component.html',
  styleUrl: './fabrica.component.scss',
})
export class FabricaComponent {
  readonly stages = STAGES;
  readonly sources = SOURCES;
  readonly reports = SCREEN_REPORTS;

  // ---- Recorrido por la arquitectura ----

  readonly selected = signal(0);
  readonly stage = computed(() => this.stages[this.selected()]);
  readonly touring = signal(false);
  private tourTimer: ReturnType<typeof setInterval> | null = null;

  /** Fuentes que consulta la etapa elegida. */
  readonly stageSources = computed(() => this.sources.filter((s) => this.stage().sources.includes(s.id)));

  readonly sourceFilterItems = [
    { label: 'Todas', value: 'todas' },
    { label: 'Solo esta etapa', value: 'etapa' },
  ];
  readonly sourceFilter = signal<'todas' | 'etapa'>('todas');
  readonly visibleSources = computed(() =>
    this.sourceFilter() === 'etapa' ? this.stageSources() : this.sources,
  );

  // ---- Flujo animado (modal) ----

  readonly flowOpen = signal(false);
  private readonly host = inject(ElementRef<HTMLElement>);

  openFlow(): void {
    this.stopTour();
    this.flowOpen.set(true);
    // Lleva el foco al recorrido para que las flechas cambien de escena. El modal de Bricks se
    // pinta después que Angular (Stencil renderiza en su propio ciclo): se espera un momento.
    setTimeout(() => (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>('.flujo')?.focus(), 150);
  }

  closeFlow(): void {
    if (!this.flowOpen()) return;
    this.flowOpen.set(false);
    (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>('.animacion__boton button')?.focus();
  }

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTour());
  }

  select(index: number): void {
    this.stopTour();
    this.selected.set(index);
  }

  previous(): void {
    this.select(Math.max(0, this.selected() - 1));
  }

  next(): void {
    this.select(Math.min(this.stages.length - 1, this.selected() + 1));
  }

  /** Flechas, Inicio y Fin mueven la selección dentro de la lista de etapas (patrón tablist). */
  onStageKeydown(event: KeyboardEvent, index: number): void {
    const last = this.stages.length - 1;
    const target =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? Math.min(last, index + 1)
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? Math.max(0, index - 1)
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null;
    if (target === null) return;
    event.preventDefault();
    this.select(target);
    document.getElementById(`etapa-tab-${this.stages[target].id}`)?.focus();
  }

  toggleTour(): void {
    if (this.touring()) {
      this.stopTour();
      return;
    }
    this.touring.set(true);
    this.selected.set(0);
    this.tourTimer = setInterval(() => {
      if (this.selected() >= this.stages.length - 1) {
        this.stopTour();
      } else {
        this.selected.update((i) => i + 1);
      }
    }, TOUR_STEP_MS);
  }

  private stopTour(): void {
    if (this.tourTimer) clearInterval(this.tourTimer);
    this.tourTimer = null;
    this.touring.set(false);
  }

  setSourceFilter(value: string): void {
    this.sourceFilter.set(value === 'etapa' ? 'etapa' : 'todas');
  }

  usesSource(source: Source): boolean {
    return this.stage().sources.includes(source.id);
  }

  /** Los anclajes `#…` no funcionan con el router; se desplaza a la sección a mano. */
  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---- Informes ----

  percent(part: number, total: number): number {
    return Math.round((part / total) * 100);
  }

  timePercent(minutes: number): number {
    return Math.min(100, Math.round((minutes / TIME_SCALE_MINUTES) * 100));
  }

  totalMinutes(report: ScreenReport): string {
    const total = report.times.reduce((sum, t) => sum + t.minutes, 0);
    return Math.round(total).toString();
  }

  minutes(value: number): string {
    return value.toFixed(1).replace('.', ',');
  }

  tagVariant(area: string): 'critical' | 'informative' | 'success' | 'warning' {
    return area === 'Bricks' ? 'critical' : area === 'Diseño' ? 'informative' : isPlatformArea(area) ? 'warning' : 'success';
  }

  /** Sugerencias para el producto (Bricks, diseño y flujo) o solo las que tratan de la plataforma de agentes. */
  suggestionsFor(report: ScreenReport, platform: boolean): Suggestion[] {
    return report.suggestions.filter((s) => isPlatformArea(s.area) === platform);
  }

  /** Plataforma de agentes con la que se generó la pantalla: Antigravity si sus sugerencias lo dicen; si no, Claude. */
  platformOf(report: ScreenReport): string {
    return report.suggestions.some((s) => s.area === 'Antigravity') ? 'Antigravity' : 'Claude';
  }

  // ---- Consumo de Claude ----

  rowTotal(row: TokenUsage): number {
    return row.fresh + row.cached + row.output;
  }

  tokenTotals(report: ScreenReport): TokenUsage {
    return report.tokens.reduce(
      (sum, r) => ({
        who: 'Total',
        calls: sum.calls + r.calls,
        fresh: sum.fresh + r.fresh,
        cached: sum.cached + r.cached,
        output: sum.output + r.output,
      }),
      { who: 'Total', calls: 0, fresh: 0, cached: 0, output: 0 },
    );
  }

  /** 98 564 586 → «98,6 M»; 420 432 → «420 k». */
  tokens(value: number): string {
    if (value >= 1_000_000) return (value / 1_000_000).toFixed(1).replace('.', ',') + ' M';
    if (value >= 1_000) return Math.round(value / 1_000) + ' k';
    return value.toString();
  }
}
