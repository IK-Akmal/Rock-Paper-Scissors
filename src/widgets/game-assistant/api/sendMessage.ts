import type { ChatRequest, ChatResponse } from "./sendMessage.types";

export class ChatError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Chat request failed: ${status}`);
    this.status = status;
  }
}

export async function sendMessage(
  data: ChatRequest,
  signal: AbortSignal,
): Promise<ChatResponse> {
  const response = await fetch("/api/chat", {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.any([signal, AbortSignal.timeout(25000)]),
  });

  if (!response.ok) throw new ChatError(response.status);

  const result = await response.json();
  if (typeof result?.answer !== "string" || !result.answer.trim()) {
    throw new Error("Invalid chat response");
  }

  return { answer: result.answer.trim() };
}
