import { ComposerPrimitive } from "@assistant-ui/react";
import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Icon } from "@/shared/ui/Icon";

import styles from "./ChatComposer.module.css";

export function ChatComposer() {
  const { t } = useTranslation();

  return (
    <ComposerPrimitive.Root className={styles.form}>
      <ComposerPrimitive.Input
        className={styles.input}
        maxLength={500}
        rows={1}
        placeholder={t("chat.placeholder")}
        aria-label={t("chat.placeholder")}
        cancelOnEscape={false}
      />
      <ComposerPrimitive.Send
        className={styles.send}
        aria-label={t("chat.send")}
      >
        <Icon icon={ArrowUp} size={20} />
      </ComposerPrimitive.Send>
    </ComposerPrimitive.Root>
  );
}
