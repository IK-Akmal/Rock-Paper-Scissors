import { describe, expect, it } from "vitest";

import { buildGameRules } from "./_buildGameRules.ts";

describe("buildGameRules", () => {
  it("maps each default move to the move it beats", () => {
    const rules = buildGameRules(["Rock", "Paper", "Scissors"]);

    expect(rules).toEqual([
      { name: "Rock", beats: ["Scissors"] },
      { name: "Paper", beats: ["Rock"] },
      { name: "Scissors", beats: ["Paper"] },
    ]);
  });

  it("wraps around the list for five custom moves", () => {
    const moves = ["Rock", "Paper", "Scissors", "Osiris", "Fire"];

    const rules = buildGameRules(moves);

    expect(rules).toEqual([
      { name: "Rock", beats: ["Osiris", "Fire"] },
      { name: "Paper", beats: ["Rock", "Fire"] },
      { name: "Scissors", beats: ["Rock", "Paper"] },
      { name: "Osiris", beats: ["Paper", "Scissors"] },
      { name: "Fire", beats: ["Scissors", "Osiris"] },
    ]);
  });

  it("uses the configured order even for familiar move names", () => {
    const rules = buildGameRules(["Rock", "Scissors", "Paper"]);

    expect(rules[0]).toEqual({ name: "Rock", beats: ["Paper"] });
  });
});
