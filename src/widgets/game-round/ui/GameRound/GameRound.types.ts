import type { Move } from "@/entities/move";

export interface GameRoundProps {
  roundNumber: number;
  moves: Move[];
  displayMoves: Move[];
  onReplay: () => void;
}
