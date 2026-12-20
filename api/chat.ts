import { GoogleGenAI } from "@google/genai";
import type { VercelRequest, VercelResponse } from "@vercel/node";

import { MAX_QUESTION_LENGTH } from "../domain/chat.js";
import { validateMoves } from "../domain/game/index.js";

import { buildGameRules } from "./_buildGameRules.js";
import { retryAfterSeconds } from "./_chatLimit.js";
import { SYSTEM_INSTRUCTION } from "./_systemInstruction.js";

const MAX_MOVES_BYTES = 16 * 1024;
const MAX_MOVES_FOR_RULES = 31;
const REQUEST_TIMEOUT_MS = 20_000;
const MAX_OUTPUT_TOKENS = 768;

export default async function chat(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { question, moves } = req.body ?? {};
  if (
    typeof question !== "string" ||
    !question.trim() ||
    question.length > MAX_QUESTION_LENGTH
  ) {
    return res.status(400).json({ error: "Invalid question" });
  }

  if (Buffer.byteLength(JSON.stringify(moves ?? null)) > MAX_MOVES_BYTES) {
    return res.status(413).json({ error: "Move list too large for chat" });
  }

  if (!validateMoves(moves)) {
    return res.status(400).json({ error: "Invalid moves configuration" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "Chat unavailable" });

  const forwarded = req.headers["x-forwarded-for"];
  const address =
    typeof forwarded === "string" && process.env.VERCEL
      ? forwarded.split(",")[0].trim()
      : req.socket.remoteAddress;
  const retry = retryAfterSeconds(address || "unknown");
  if (retry) {
    res.setHeader("Retry-After", String(retry));
    return res.status(429).json({ error: "Too many requests" });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { timeout: REQUEST_TIMEOUT_MS },
    });
    const names = moves.map((name) => name.trim());
    const rules =
      names.length <= MAX_MOVES_FOR_RULES ? buildGameRules(names) : undefined;
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: JSON.stringify({
        question: question.trim(),
        moves: names,
        rules,
      }),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: MAX_OUTPUT_TOKENS,
      },
    });

    const answer = response.text?.trim();
    if (!answer)
      return res.status(502).json({ error: "Empty response from AI" });
    return res.status(200).json({ answer });
  } catch (error) {
    if (error instanceof Error && "status" in error && error.status === 429) {
      return res.status(429).json({ error: "Too many requests" });
    }
    return res.status(502).json({ error: "Failed to generate response" });
  }
}
