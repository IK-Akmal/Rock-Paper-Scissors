import { useMemo } from "react";

import {
  AssistantRuntimeProvider,
  AuiConfig,
  AuiIf,
  Suggestions,
  ThreadPrimitive,
} from "@assistant-ui/react";
import { useTranslation } from "react-i18next";

import { useLocalizedMoves, useMoves } from "@/entities/move";

import { MAX_QUESTION_LENGTH } from "@/shared/config";
import { Paragraph } from "@/shared/ui/Paragraph";

import { useChatConnection } from "../../model/useChatConnection";
import { ChatComposer } from "../ChatComposer/ChatComposer";
import { ChatMessage } from "../ChatMessage/ChatMessage";
import { ChatSuggestions } from "../ChatSuggestions/ChatSuggestions";

import styles from "./AssistantThread.module.css";

export default function AssistantThread() {
  const { t } = useTranslation();

  const { moves } = useMoves();
  const localizedMoves = useLocalizedMoves(moves);
  const runtime = useChatConnection(localizedMoves);
  const prompts = useMemo(
    () =>
      [
        t("chat.beats", { move: localizedMoves[0].name }),
        t("chat.strategy"),
        t("chat.verify"),
      ].filter((prompt) => prompt.length <= MAX_QUESTION_LENGTH),
    [localizedMoves, t],
  );

  return (
    <AssistantRuntimeProvider
      runtime={runtime}
      config={AuiConfig({ suggestions: Suggestions(prompts) })}
    >
      <ThreadPrimitive.Root className={styles.thread}>
        <ThreadPrimitive.Viewport
          className={styles.viewport}
          role="log"
          aria-label={t("chat.title")}
        >
          <AuiIf condition={(s) => s.thread.isEmpty}>
            <ChatSuggestions />
          </AuiIf>
          <ThreadPrimitive.Messages components={{ Message: ChatMessage }} />
          <AuiIf condition={(s) => s.thread.isRunning}>
            <Paragraph role="status" className={styles.thinking}>
              {t("chat.thinking")}
            </Paragraph>
          </AuiIf>
        </ThreadPrimitive.Viewport>
        <Paragraph className={styles.notice}>{t("chat.privacy")}</Paragraph>
        <ChatComposer />
      </ThreadPrimitive.Root>
    </AssistantRuntimeProvider>
  );
}
