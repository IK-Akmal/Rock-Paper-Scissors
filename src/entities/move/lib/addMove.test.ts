import { starWars } from "unique-names-generator";
import { expect, it } from "vitest";

import { DEFAULT_MOVES } from "../config/constants";

import { addMove } from "./addMove";

it("appends a move with a name from the Star Wars dictionary", () => {
  const moves = addMove(DEFAULT_MOVES);
  expect(moves.slice(0, -1)).toEqual(DEFAULT_MOVES);
  expect(starWars).toContain(moves.at(-1)?.name);
});
