import { type PropsWithChildren, useState } from "react";

import {
  DEFAULT_MOVES,
  MoveValueContext,
  SaveMovesContext,
} from "@/entities/move";

export function MoveProvider({ children }: PropsWithChildren) {
  const [moves, saveMoves] = useState(DEFAULT_MOVES);

  return (
    <SaveMovesContext.Provider value={saveMoves}>
      <MoveValueContext.Provider value={moves}>
        {children}
      </MoveValueContext.Provider>
    </SaveMovesContext.Provider>
  );
}
