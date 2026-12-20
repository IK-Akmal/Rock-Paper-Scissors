import { useMemo } from "react";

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

  return useMemo(() => {
    return moves.map((move) => {
      if (!isDefaultMove(move)) return move;

      const name = t(move.id);
      if (name === move.name) return move;

      const translated = normalizeName(name);
      const taken = moves.some(
        (other) => normalizeName(other.name) === translated,
      );
      return taken ? move : { ...move, name };
    });
  }, [moves, t]);
}
