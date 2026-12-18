import { expect, it } from "vitest";

import { DEFAULT_MOVES } from "../config/constants";

import { validateMoves } from "./validateMoves";

it("validates names and counts", () => {
  expect(validateMoves(DEFAULT_MOVES)).toBe(true);
  const four = [...DEFAULT_MOVES, { id: "4", name: "Fire" }];
  expect(validateMoves(DEFAULT_MOVES.slice(0, 1))).toBe(false);
  expect(validateMoves(four)).toBe(false);
  expect(validateMoves([...four, { id: "5", name: "Water" }])).toBe(true);
  for (const name of [" ", " rock "])
    expect(
      validateMoves([...DEFAULT_MOVES.slice(0, 2), { id: "3", name }]),
    ).toBe(false);
});
