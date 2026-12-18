import { expect, it } from "vitest";

import { DEFAULT_MOVES } from "../config/constants";

import { reorderMoves } from "./reorderMoves";

it("moves rock to the end without changing the original order", () => {
  const reordered = reorderMoves(DEFAULT_MOVES, 0, 2);
  const [rock, paper, scissors] = DEFAULT_MOVES;
  expect(rock.name).toBe("Rock");
  expect(reordered).toEqual([paper, scissors, rock]);
});
