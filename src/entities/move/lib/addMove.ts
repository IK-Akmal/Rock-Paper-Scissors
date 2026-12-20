import { starWars, uniqueNamesGenerator } from "unique-names-generator";

import type { Move } from "../model/types";

export function addMove(moves: Move[]) {
  const name = uniqueNamesGenerator({
    dictionaries: [starWars],
    style: "capital",
  });
  return [...moves, { id: crypto.randomUUID(), name }];
}
