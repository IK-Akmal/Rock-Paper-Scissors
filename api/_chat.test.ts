import type { VercelRequest, VercelResponse } from "@vercel/node";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import chat from "./chat.ts";

const generate = vi.hoisted(() => vi.fn());
vi.mock("@google/genai", () => ({
  GoogleGenAI: class {
    models = { generateContent: generate };
  },
}));

const moves = ["Rock", "Paper", "Scissors", "Osiris", "Fire"];

async function request(body: unknown, address = "test") {
  const req = {
    method: "POST",
    body,
    headers: {},
    socket: { remoteAddress: address },
  } as VercelRequest;
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn(),
    setHeader: vi.fn(),
  };
  await chat(req, res as unknown as VercelResponse);
  return res;
}

describe("chat endpoint", () => {
  beforeEach(() => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    generate.mockReset().mockResolvedValue({ text: "  Rock and Fire  " });
  });
  afterEach(() => vi.unstubAllEnvs());

  it("sends only the question and active game rules", async () => {
    const res = await request({
      question: " What beats Osiris? ",
      moves,
      key: "private",
      cpu: 1,
    });
    const input = JSON.parse(generate.mock.calls[0][0].contents);
    expect(Object.keys(input).sort()).toEqual(["moves", "question", "rules"]);
    expect(input.question).toBe("What beats Osiris?");
    expect(input.rules[0]).toEqual({ name: "Rock", beats: ["Osiris", "Fire"] });
    expect(res.json).toHaveBeenCalledWith({ answer: "Rock and Fire" });
  });

  it("keeps large configurations linear", async () => {
    const names = Array.from({ length: 101 }, (_, i) => String(i));
    await request({ question: "Rules?", moves: names });
    expect(JSON.parse(generate.mock.calls[0][0].contents)).toEqual({
      question: "Rules?",
      moves: names,
    });
  });

  it.each([
    { question: " ", moves, status: 400 },
    { question: "x".repeat(501), moves, status: 400 },
    { question: "Help", moves: ["A", "B", " a "], status: 400 },
    { question: "Help", moves: ["A", "B", "x".repeat(17000)], status: 413 },
  ])(
    "rejects invalid input before calling Gemini (%#)",
    async ({ question, moves, status }) => {
      const res = await request({ question, moves });
      expect(res.status).toHaveBeenCalledWith(status);
      expect(generate).not.toHaveBeenCalled();
    },
  );

  it("handles missing credentials", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    const res = await request({ question: "Help", moves });
    expect(res.status).toHaveBeenCalledWith(503);
    expect(generate).not.toHaveBeenCalled();
  });

  it("does not leak provider errors", async () => {
    generate.mockRejectedValueOnce(new Error("sensitive details"));
    const res = await request({ question: "Help", moves });
    expect(res.status).toHaveBeenCalledWith(502);
    expect(res.json).toHaveBeenCalledWith({
      error: "Failed to generate response",
    });
  });

  it("throttles repeated requests from the same address", async () => {
    const body = { question: "Help", moves };
    for (let i = 0; i < 12; i++) await request(body, "busy");
    const res = await request(body, "busy");
    expect(res.status).toHaveBeenCalledWith(429);
    expect(generate).toHaveBeenCalledTimes(12);
  });
});
