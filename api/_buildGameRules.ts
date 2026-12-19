import { determineWinner } from "../domain/game/index.js";

export function buildGameRules(moves: string[]) {
  return moves.map((name, index) => ({
    name,
    beats: moves.filter(
      (_, opponentIndex) =>
        determineWinner(index, opponentIndex, moves.length) === "win",
    ),
  }));
}
