import { use } from "react";

import { SaveMovesContext } from "./SaveMovesContext";

export function useSaveMoves() {
  const saveMoves = use(SaveMovesContext);
  if (!saveMoves) throw new Error("useSaveMoves requires MoveProvider");
  return saveMoves;
}
