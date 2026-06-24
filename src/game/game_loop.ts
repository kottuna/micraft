export interface TickContext {
  deltaMs: number;
  elapsedMs: number;
}

export type TickHandler = (ctx: TickContext) => void;

export class GameLoop {
  private running = false;
  private elapsedMs = 0;

  constructor(private readonly onTick: TickHandler) {}

  tick(deltaMs: number): void {
    if (!this.running) return;
    this.elapsedMs += deltaMs;
    this.onTick({ deltaMs, elapsedMs: this.elapsedMs });
  }

  start(): void {
    this.running = true;
  }

  stop(): void {
    this.running = false;
  }
}
