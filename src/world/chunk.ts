export type BlockId = number;

export interface Block {
  id: BlockId;
  meta: number;
  light: number;
}

export interface ChunkPosition {
  x: number;
  z: number;
}

export interface Chunk {
  position: ChunkPosition;
  blocks: Uint16Array;
}

export const CHUNK_SIZE_X = 16;
export const CHUNK_SIZE_Z = 16;
export const CHUNK_SIZE_Y = 256;

export function getBlockIndex(x: number, y: number, z: number): number {
  return x + CHUNK_SIZE_X * (z + CHUNK_SIZE_Z * y);
}
