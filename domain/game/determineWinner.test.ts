import { expect, it } from "vitest";

import { determineWinner } from "./determineWinner.ts";

it("rock beats scissors and loses to paper", () => {
  expect(determineWinner(0, 2, 3)).toBe("win");
  expect(determineWinner(0, 1, 3)).toBe("lose");
});

it.each([3, 5, 7, 101])("balances %i moves", (n) => {
  for (let i = 0; i < n; i++) {
    const outcomes = Array.from({ length: n }, (_, j) =>
      determineWinner(i, j, n),
    );
    expect(outcomes.filter((x) => x === "win")).toHaveLength((n - 1) / 2);
    expect(outcomes[i]).toBe("draw");
    expect(
      outcomes.every((x, j) => i === j || x !== determineWinner(j, i, n)),
    ).toBe(true);
  }
});
