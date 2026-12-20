import { type PropsWithChildren, useState } from "react";

import { DEFAULT_MOVES, MoveContext } from "@/entities/move";

export function MoveProvider({ children }: PropsWithChildren) {
  const [moves, saveMoves] = useState(DEFAULT_MOVES);

  return (
    <MoveContext.Provider value={{ moves, saveMoves }}>
      {children}
    </MoveContext.Provider>
  );
}
