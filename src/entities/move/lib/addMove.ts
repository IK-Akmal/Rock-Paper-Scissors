import { randomIndex } from "@/shared/lib/crypto";

import { normalizeName } from "../../../../domain/game";
import { MOVE_NAMES, MOVE_PREFIXES } from "../config/moveNames";
import type { Move } from "../model/types";

function generateMoveName(moves: Move[]) {
  const taken = new Set(moves.map((move) => normalizeName(move.name)));
  const available = MOVE_NAMES.filter(
    (name) => !taken.has(normalizeName(name)),
  );

  if (available.length) return available[randomIndex(available.length)];

  let name: string = MOVE_NAMES[randomIndex(MOVE_NAMES.length)];
  do {
    const prefix = MOVE_PREFIXES[randomIndex(MOVE_PREFIXES.length)];
    name = `${prefix} ${name}`;
  } while (taken.has(normalizeName(name)));

  return name;
}

export function addMove(moves: Move[]) {
  const name = generateMoveName(moves);
  return [...moves, { id: crypto.randomUUID(), name }];
}
