import {
  ActionBarPrimitive,
  MessagePrimitive,
  useAuiState,
} from "@assistant-ui/react";
import { useTranslation } from "react-i18next";

import styles from "./ChatMessage.module.css";

export function ChatMessage() {
  const { t } = useTranslation();
  const role = useAuiState((s) => s.message.role);
  const status = useAuiState((s) => s.message.status);
  const last = useAuiState((s) => s.message.isLast);

  if (status?.type === "running") return null;
  if (status?.type === "incomplete") {
    const code =
      status.error === "busy" || status.error === "large"
        ? status.error
        : "error";
    return (
      <MessagePrimitive.Root role="alert" className={styles.failure}>
        {t(`chat.${code}`)}
        {last && code !== "large" && (
          <ActionBarPrimitive.Reload className={styles.retry}>
            {t("chat.retry")}
          </ActionBarPrimitive.Reload>
        )}
      </MessagePrimitive.Root>
    );
  }

  return (
    <MessagePrimitive.Root className={styles.message} data-role={role}>
      <strong>{role === "user" ? t("chat.user") : t("chat.assistant")}</strong>
      <MessagePrimitive.Parts />
    </MessagePrimitive.Root>
  );
}
