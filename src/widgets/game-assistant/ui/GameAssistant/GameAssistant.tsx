import { lazy, Suspense, useRef, useState } from "react";

import { MessageCircleQuestion, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/Button";
import { Icon } from "@/shared/ui/Icon";

import styles from "./GameAssistant.module.css";

const AssistantThread = lazy(
  () => import("../AssistantThread/AssistantThread"),
);

export function GameAssistant() {
  const dialog = useRef<HTMLDialogElement>(null);

  const { t } = useTranslation();

  const [opened, setOpened] = useState(false);

  return (
    <div className={styles.dock}>
      <Button
        className={styles.launcher}
        aria-label={t("chat.open")}
        aria-haspopup="dialog"
        onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
        }}
      >
        <Icon icon={MessageCircleQuestion} size={23} />
        <span>{t("chat.title")}</span>
      </Button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="chat-title"
      >
        <header className={styles.header}>
          <Icon icon={MessageCircleQuestion} size={22} />
          <strong id="chat-title">{t("chat.title")}</strong>
          <Button
            aria-label={t("chat.close")}
            onClick={() => dialog.current?.close()}
          >
            <Icon icon={X} size={20} />
          </Button>
        </header>
        {opened && (
          <Suspense
            fallback={
              <div role="status" className={styles.loading}>
                {t("chat.thinking")}
              </div>
            }
          >
            <AssistantThread />
          </Suspense>
        )}
      </dialog>
    </div>
  );
}
