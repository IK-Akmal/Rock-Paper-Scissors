import { useTranslation } from "react-i18next";

import { normalizeName } from "../../../../domain/game";
import { DEFAULT_MOVES } from "../config/constants";

import type { Move } from "./types";

function isDefaultMove(move: Move) {
  return DEFAULT_MOVES.some(
    (original) => original.id === move.id && original.name === move.name,
  );
}

export function useLocalizedMoves(moves: Move[]) {
  const { t } = useTranslation();
  const reservedNames = new Set(
    moves
      .filter((move) => !isDefaultMove(move))
      .map((move) => normalizeName(move.name)),
  );

  return moves.map((move) => {
    if (!isDefaultMove(move)) return move;

    const name = t(move.id);
    if (reservedNames.has(normalizeName(name))) return move;

    return { ...move, name };
  });
}
