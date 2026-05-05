export const CHUNK_SIZE_X = 16;
export const CHUNK_SIZE_Z = 16;
export const CHUNK_SIZE_Y = 256;

export function getBlockIndex(x, y, z) {
  return x + CHUNK_SIZE_X * (z + CHUNK_SIZE_Z * y);
}
