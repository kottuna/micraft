import { CHUNK_SIZE_X, CHUNK_SIZE_Y, CHUNK_SIZE_Z, Chunk, ChunkPosition } from './chunk';

export interface GenerationContext {
  seed: number;
}

export function generateFlatChunk(position: ChunkPosition, _ctx: GenerationContext): Chunk {
  const blocks = new Uint16Array(CHUNK_SIZE_X * CHUNK_SIZE_Y * CHUNK_SIZE_Z);

  for (let y = 0; y < CHUNK_SIZE_Y; y += 1) {
    for (let z = 0; z < CHUNK_SIZE_Z; z += 1) {
      for (let x = 0; x < CHUNK_SIZE_X; x += 1) {
        const index = x + CHUNK_SIZE_X * (z + CHUNK_SIZE_Z * y);
        blocks[index] = y < 60 ? 1 : 0;
      }
    }
  }

  return { position, blocks };
}
