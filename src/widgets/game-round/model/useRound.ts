import { useState } from "react";

import { determineWinner, type Move } from "@/entities/move";

import { createCommitment } from "./commitment";
import type { RoundState } from "./types";

function startRound(moves: Move[]): RoundState {
  try {
    return { phase: "ready", commitment: createCommitment(moves) };
  } catch {
    return { phase: "error" };
  }
}

export function useRound(moves: Move[]) {
  const [round, setRound] = useState(() => startRound(moves));

  function selectMove(playerIndex: number) {
    if (round.phase !== "ready") return;

    const computer = round.commitment.reveal();
    const outcome = determineWinner(playerIndex, computer.cpu, moves.length);
    setRound({
      phase: "finished",
      hash: round.commitment.hash,
      result: { playerIndex, computer, outcome },
    });
  }

  return { round, selectMove };
}
