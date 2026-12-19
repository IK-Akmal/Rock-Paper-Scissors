import { expect, it } from "vitest";

import { validateMoves } from "../../../../domain/game";
import { DEFAULT_MOVES } from "../config/constants";
import { MOVE_NAMES } from "../config/moveNames";

import { addMove } from "./addMove";

it("picks the only free name despite different casing and spaces", () => {
  const occupied = MOVE_NAMES.slice(1).map((name) => ({
    id: name,
    name: " " + name.toUpperCase() + " ",
  }));
  const moves = [...DEFAULT_MOVES, ...occupied];
  expect(addMove(moves).at(-1)?.name).toBe(MOVE_NAMES[0]);
});

it("keeps generating unique names after exhausting the short names", () => {
  let moves = DEFAULT_MOVES;
  while (moves.length < 301) moves = addMove(moves);

  expect(validateMoves(moves.map((move) => move.name))).toBe(true);
  expect(new Set(moves.map((move) => move.id)).size).toBe(301);
  for (const move of moves.slice(DEFAULT_MOVES.length)) {
    expect(move.name).toMatch(/^[A-Z][a-z]+( [A-Z][a-z]+)*$/);
  }
});
