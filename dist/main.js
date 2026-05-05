import { GameLoop } from './game/game_loop.js';
import { Inventory } from './systems/inventory.js';
import { generateFlatChunk } from './world/generation.js';

const inventory = new Inventory(9);
inventory.add({ itemId: 'wood', count: 16 });

const chunk = generateFlatChunk({ x: 0, z: 0 }, { seed: 42 });

const loop = new GameLoop(({ deltaMs, elapsedMs }) => {
  if (elapsedMs % 1000 < deltaMs) {
    console.log(`tick=${Math.floor(elapsedMs)}ms blocks=${chunk.blocks.length}`);
  }
});

loop.start();

let elapsed = 0;
const interval = setInterval(() => {
  loop.tick(50);
  elapsed += 50;

  if (elapsed >= 3000) {
    clearInterval(interval);
    loop.stop();

    console.log('Demo complete.');
    console.log('Inventory:', inventory.getAll());
    console.log('Surface block at y=59:', chunk.blocks[59 * 16 * 16]);
  }
}, 50);
