import { describe, expect, it } from "vitest";

import { validateMoves } from "./validateMoves.ts";

describe("validateMoves", () => {
  it("accepts odd lists of at least three distinct names", () => {
    const moves = ["Rock", "Paper", "Scissors"];

    expect(validateMoves(moves)).toBe(true);
    expect(validateMoves([...moves, "Night Sky", "Fire"])).toBe(true);
  });

  it.each([
    { moves: undefined },
    { moves: null },
    { moves: "Rock" },
    { moves: [] },
    { moves: ["Rock"] },
    { moves: ["Rock", "Paper", "Scissors", "Fire"] },
    { moves: ["Rock", 42, "Fire"] },
    { moves: ["Rock", null, "Fire"] },
    { moves: ["Rock", { name: "Paper" }, "Fire"] },
    { moves: ["Rock", "", "Fire"] },
    { moves: ["Rock", "  ", "Fire"] },
    { moves: ["Rock", "Paper", " rock "] },
  ])("rejects $moves", ({ moves }) => {
    expect(validateMoves(moves)).toBe(false);
  });
});
