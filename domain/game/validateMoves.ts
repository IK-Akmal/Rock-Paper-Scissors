import { normalizeName } from "./normalizeName.ts";

export const MIN_MOVES = 3;

export function validateMoves(moves: unknown): moves is string[] {
  if (
    !Array.isArray(moves) ||
    moves.length < MIN_MOVES ||
    moves.length % 2 === 0
  ) {
    return false;
  }

  const names = new Set<string>();

  for (const move of moves) {
    if (typeof move !== "string") return false;

    const name = normalizeName(move);
    if (!name || names.has(name)) return false;

    names.add(name);
  }

  return true;
}
