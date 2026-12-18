import { MIN_MOVES } from "../config/constants";
import type { Move } from "../model/types";

import { normalizeName } from "./normalizeName";

export function validateMoves(moves: Move[]) {
  if (moves.length < MIN_MOVES || moves.length % 2 === 0) return false;
  const uniqueNames = new Set(moves.map((move) => normalizeName(move.name)));
  return !uniqueNames.has("") && uniqueNames.size === moves.length;
}
