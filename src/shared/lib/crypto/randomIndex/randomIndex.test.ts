import { expect, it, vi } from "vitest";

import { randomIndex } from "./randomIndex";

it.each([0, -1, 1.5, 2 ** 32 + 1])("rejects invalid length %s", (length) => {
  expect(() => randomIndex(length)).toThrow(RangeError);
});

it("resamples values outside the largest evenly divisible range", () => {
  const samples = [0xffffffff, 5];
  const random = vi
    .spyOn(crypto, "getRandomValues")
    .mockImplementation((array) => {
      if (array instanceof Uint32Array) array[0] = samples.shift() ?? 0;
      return array;
    });

  try {
    expect(randomIndex(3)).toBe(2);
    expect(random).toHaveBeenCalledTimes(2);
  } finally {
    random.mockRestore();
  }
});
