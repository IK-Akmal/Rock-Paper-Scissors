import { browserCrypto, integer } from "random-js";

import { normalizeName } from "../../../../domain/game";
import { MOVE_NAMES, MOVE_PREFIXES } from "../config/moveNames";
import type { Move } from "../model/types";

function generateMoveName(moves: Move[]) {
  const taken = new Set(moves.map((move) => normalizeName(move.name)));
  const available = MOVE_NAMES.filter(
    (name) => !taken.has(normalizeName(name)),
  );

  if (available.length)
    return available[integer(0, available.length - 1)(browserCrypto)];

  let name: string =
    MOVE_NAMES[integer(0, MOVE_NAMES.length - 1)(browserCrypto)];
  do {
    const prefix =
      MOVE_PREFIXES[integer(0, MOVE_PREFIXES.length - 1)(browserCrypto)];
    name = `${prefix} ${name}`;
  } while (taken.has(normalizeName(name)));

  return name;
}

export function addMove(moves: Move[]) {
  const name = generateMoveName(moves);
  return [...moves, { id: crypto.randomUUID(), name }];
}
