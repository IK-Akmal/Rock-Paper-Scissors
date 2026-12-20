import { use } from "react";

import { MoveContext } from "./MoveContext";

export function useMoves() {
  const context = use(MoveContext);
  if (!context) throw new Error("useMoves requires MoveProvider");
  return context;
}
