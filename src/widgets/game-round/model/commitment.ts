import { browserCrypto, integer } from "random-js";

import type { Move } from "@/entities/move";

import { generateHmac } from "@/shared/lib/crypto";

import type { Commitment } from "./types";

export function createCommitment(moves: Move[]): Commitment {
  const cpu = integer(0, moves.length - 1)(browserCrypto);
  const key = btoa(
    String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))),
  );
  const hash = generateHmac(key, moves[cpu].name);
  return { hash, reveal: () => ({ key, cpu }) };
}
