import type { determineWinner } from "@/entities/move";

export type GameResult = ReturnType<typeof determineWinner>;

export interface RevealedMove {
  cpu: number;
  key: string;
}

export interface Commitment {
  hash: string;
  reveal: () => RevealedMove;
}

export interface FinishedRound {
  playerIndex: number;
  computer: RevealedMove;
  outcome: GameResult;
}

export type RoundState =
  | { phase: "error" }
  | { phase: "ready"; commitment: Commitment }
  | { phase: "finished"; hash: string; result: FinishedRound };
