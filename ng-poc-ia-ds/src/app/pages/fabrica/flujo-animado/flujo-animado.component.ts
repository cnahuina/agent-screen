import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { NgComponentsLibraryModule } from '@bricks/ng-components';

import { Actor, ActorId, ACTORS, DecisionOption, FLOW_SCENES, LINKS, Move, Scene } from './flujo-animado.data';

/** Duración de cada pulso de una escena (un mensaje entre actores o una salida de una decisión). */
export const BEAT_MS = 1600;
/** Tiempo de lectura que queda al final de cada escena antes de pasar a la siguiente. */
export const READ_MS = 5000;
const TICK_MS = 100;

type MoveState = 'hecho' | 'actual' | 'pendiente';

/**
 * Recorrido animado de la arquitectura agéntica: escenas con actores, mensajes que viajan entre
 * ellos y decisiones. Se reproduce solo al montarse; se puede pausar, ir más lento o saltar de escena.
 */
@Component({
  selector: 'app-flujo-animado',
  imports: [NgComponentsLibraryModule],
  templateUrl: './flujo-animado.component.html',
  styleUrl: './flujo-animado.component.scss',
})
export class FlujoAnimadoComponent {
  readonly scenes = FLOW_SCENES;
  readonly actors = ACTORS;
  private readonly actorById = new Map(ACTORS.map((a) => [a.id, a]));
  readonly links = LINKS.map(([a, b]) => ({ a: this.actor(a), b: this.actor(b), ids: [a, b] as const }));

  readonly index = signal(0);
  readonly elapsed = signal(0);
  readonly playing = signal(true);
  readonly speed = signal<'normal' | 'lenta'>('normal');
  readonly speedItems = [
    { label: 'Normal', value: 'normal' },
    { label: 'Lenta', value: 'lenta' },
  ];

  readonly scene = computed(() => this.scenes[this.index()]);
  readonly beats = computed(() => beatsOf(this.scene()));
  readonly duration = computed(() => this.beats() * BEAT_MS + READ_MS);
  readonly beat = computed(() => Math.min(this.beats() - 1, Math.floor(this.elapsed() / BEAT_MS)));
  readonly progress = computed(() => Math.min(100, (this.elapsed() / this.duration()) * 100));

  /** Mensaje que está viajando ahora; null cuando ya llegaron todos. */
  readonly currentMove = computed<Move | null>(() => {
    const moves = this.scene().moves;
    return this.elapsed() < moves.length * BEAT_MS ? (moves[this.beat()] ?? null) : null;
  });

  /** Lista de 0 o 1 elementos con clave propia: así el paquete se vuelve a crear y la animación arranca de nuevo. */
  readonly packet = computed(() => {
    const move = this.currentMove();
    if (!move) return [];
    const from = this.actor(move.from);
    const to = this.actor(move.to);
    return [{ key: `${this.scene().id}-${this.beat()}`, move, from, to }];
  });

  /** Duración del viaje del paquete, ajustada a la velocidad. */
  readonly travelMs = computed(() => Math.round((BEAT_MS * 0.75) / this.rate()));

  private readonly rate = computed(() => (this.speed() === 'lenta' ? 0.6 : 1));
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.start();
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  actor(id: ActorId): Actor {
    return this.actorById.get(id)!;
  }

  // ---- Reproducción ----

  togglePlay(): void {
    if (this.playing()) {
      this.playing.set(false);
      this.stop();
      return;
    }
    if (this.index() === this.scenes.length - 1 && this.elapsed() >= this.duration()) this.goTo(0);
    this.playing.set(true);
    this.start();
  }

  setSpeed(value: string): void {
    this.speed.set(value === 'lenta' ? 'lenta' : 'normal');
  }

  goTo(index: number): void {
    this.index.set(Math.max(0, Math.min(this.scenes.length - 1, index)));
    this.elapsed.set(0);
  }

  previous(): void {
    this.goTo(this.index() - 1);
  }

  next(): void {
    this.goTo(this.index() + 1);
  }

  restart(): void {
    this.goTo(0);
    if (!this.playing()) this.togglePlay();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.next();
    else if (event.key === 'ArrowLeft') this.previous();
    else return;
    event.preventDefault();
  }

  private start(): void {
    this.stop();
    this.timer = setInterval(() => this.tick(), TICK_MS);
  }

  private stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  private tick(): void {
    const elapsed = this.elapsed() + TICK_MS * this.rate();
    if (elapsed < this.duration()) {
      this.elapsed.set(elapsed);
    } else if (this.index() < this.scenes.length - 1) {
      this.goTo(this.index() + 1);
    } else {
      this.elapsed.set(this.duration());
      this.playing.set(false);
      this.stop();
    }
  }

  // ---- Estado de cada pieza en la escena ----

  isActive(id: ActorId): boolean {
    return this.scene().actors.includes(id);
  }

  isSender(id: ActorId): boolean {
    return this.currentMove()?.from === id;
  }

  isReceiver(id: ActorId): boolean {
    return this.currentMove()?.to === id;
  }

  /** Una conexión se enciende cuando ya pasó por ella algún mensaje de la escena. */
  isLinkActive(ids: readonly [ActorId, ActorId]): boolean {
    return this.scene().moves.some(
      (m, i) => i <= this.beat() && ids.includes(m.from) && ids.includes(m.to),
    );
  }

  moveState(i: number): MoveState {
    const done = this.elapsed() >= (i + 1) * BEAT_MS;
    if (done) return 'hecho';
    return i === this.beat() ? 'actual' : 'pendiente';
  }

  /** Una salida de la decisión se marca a mitad de su pulso. */
  isTaken(option: DecisionOption): boolean {
    return option.at !== undefined && this.elapsed() >= option.at * BEAT_MS + BEAT_MS / 2;
  }

  /** Agente de IA que interviene en el mensaje en curso (el que recibe el encargo o el que responde). */
  readonly invoked = computed(() => {
    const move = this.currentMove();
    if (!move) return null;
    const agent = [this.actor(move.to), this.actor(move.from)].find((a) => a.tone === 'agente');
    return agent?.agent ?? null;
  });

  phaseClass(scene: Scene): string {
    return 'fase--' + scene.phase.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
}

function beatsOf(scene: Scene): number {
  const lastOption = Math.max(-1, ...(scene.decision?.options.map((o) => o.at ?? -1) ?? []));
  return Math.max(1, scene.moves.length, lastOption + 1);
}
