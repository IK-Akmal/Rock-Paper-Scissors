import { expect, it } from "vitest";

import { generateHmac } from "./generateHmac";

it.each(["Rock", "Scissors", "Paper", "🔥"])(
  "verifies HMAC for %s with Web Crypto",
  async (message) => {
    const key = "YWJjZA==";
    const encoder = new TextEncoder();
    const verificationKey = await crypto.subtle.importKey(
      "raw",
      encoder.encode(key),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const hash = generateHmac(key, message);
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
    const signature = Uint8Array.from(hash.match(/../g)!, (pair) =>
      parseInt(pair, 16),
    );
    const valid = await crypto.subtle.verify(
      "HMAC",
      verificationKey,
      signature,
      encoder.encode(message),
    );
    expect(valid).toBe(true);
  },
);
