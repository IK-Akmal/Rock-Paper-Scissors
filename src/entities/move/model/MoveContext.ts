import { createContext } from "react";

import type { Move } from "./types";

type MoveContextValue = {
  moves: Move[];
  saveMoves: (moves: Move[]) => void;
};

export const MoveContext = createContext<MoveContextValue | null>(null);
