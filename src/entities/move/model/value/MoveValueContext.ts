import { createContext } from "react";

import type { Move } from "../types";

export const MoveValueContext = createContext<Move[] | null>(null);
