import { createContext } from "react";

import type { Move } from "../types";

export const SaveMovesContext = createContext<((moves: Move[]) => void) | null>(
  null,
);
