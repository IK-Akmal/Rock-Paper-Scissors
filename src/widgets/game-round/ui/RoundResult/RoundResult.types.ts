import type { Move } from "@/entities/move";

import type { FinishedRound } from "../../model/types";

export interface RoundResultProps {
  moves: Move[];
  result: FinishedRound;
  onReplay: () => void;
}
