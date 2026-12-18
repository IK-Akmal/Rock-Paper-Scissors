import { useCallback, useState } from "react";

import { GameRound } from "@/widgets/game-round";

import { useLocalizedMoves, useMoves } from "@/entities/move";

export function GamePage() {
  const moves = useMoves();
  const displayMoves = useLocalizedMoves(moves);

  const [roundNumber, setRoundNumber] = useState(1);

  console.log({ displayMoves });

  const onReplay = useCallback(() => {
    setRoundNumber((prev) => prev + 1);
  }, []);

  return (
    <GameRound
      moves={moves}
      key={roundNumber}
      onReplay={onReplay}
      roundNumber={roundNumber}
      displayMoves={displayMoves}
    />
  );
}
