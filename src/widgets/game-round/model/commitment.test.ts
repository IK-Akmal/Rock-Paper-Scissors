import { expect, it } from "vitest";

import { DEFAULT_MOVES } from "@/entities/move";

import { generateHmac } from "@/shared/lib/crypto";

import { createCommitment } from "./commitment";
it("binds the exact name to a fresh key", () => {
  const commitment = createCommitment(DEFAULT_MOVES);
  const { key, cpu } = commitment.reveal();
  const moveName = DEFAULT_MOVES[cpu].name;
  expect(generateHmac(key, moveName)).toBe(commitment.hash);
  expect(generateHmac(key, moveName + "!")).not.toBe(commitment.hash);
  expect(createCommitment(DEFAULT_MOVES).reveal().key).not.toBe(key);
});
