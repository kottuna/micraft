export class GameLoop {
  running = false;
  elapsedMs = 0;

  constructor(onTick) {
    this.onTick = onTick;
  }

  tick(deltaMs) {
    if (!this.running) return;
    this.elapsedMs += deltaMs;
    this.onTick({ deltaMs, elapsedMs: this.elapsedMs });
  }

  start() {
    this.running = true;
  }

  stop() {
    this.running = false;
  }
}
