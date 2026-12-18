import { use } from "react";

import { MoveValueContext } from "./MoveValueContext";

export function useMoves() {
  const moves = use(MoveValueContext);
  if (!moves) throw new Error("useMoves requires MoveProvider");
  return moves;
}
