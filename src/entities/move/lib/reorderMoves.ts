import type { Move } from "../model/types";

export function reorderMoves(moves: Move[], from: number, to: number) {
  const reordered = moves.slice();
  const [selectedMove] = reordered.splice(from, 1);
  reordered.splice(to, 0, selectedMove);
  return reordered;
}
