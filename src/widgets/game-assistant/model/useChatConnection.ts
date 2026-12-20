import { type ChatModelAdapter, useLocalRuntime } from "@assistant-ui/react";

import type { Move } from "@/entities/move";

import { ChatError, sendMessage } from "../api/sendMessage";

export function useChatConnection(moves: Move[]) {
  const adapter: ChatModelAdapter = {
    async run({ messages, abortSignal }) {
      const question = messages
        .at(-1)
        ?.content.find((part) => part.type === "text")
        ?.text.trim();

      if (!question) {
        return {
          status: { type: "incomplete", reason: "error", error: "error" },
        };
      }

      const moveNames = moves.map((move) => move.name);

      try {
        const { answer } = await sendMessage(
          { question, moves: moveNames },
          abortSignal,
        );
        return { content: [{ type: "text", text: answer }] };
      } catch (cause) {
        const status = cause instanceof ChatError ? cause.status : undefined;
        const error =
          status === 429 ? "busy" : status === 413 ? "large" : "error";
        return { status: { type: "incomplete", reason: "error", error } };
      }
    },
  };

  return useLocalRuntime(adapter);
}
