import { SuggestionPrimitive, ThreadPrimitive } from "@assistant-ui/react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Icon } from "@/shared/ui/Icon";
import { Paragraph } from "@/shared/ui/Paragraph";

import styles from "./ChatSuggestions.module.css";

export function ChatSuggestions() {
  const { t } = useTranslation();

  return (
    <div className={styles.suggestions}>
      <Paragraph className={styles.intro}>{t("chat.intro")}</Paragraph>
      <ThreadPrimitive.Suggestions>
        {() => (
          <SuggestionPrimitive.Trigger className={styles.prompt} send>
            <SuggestionPrimitive.Title />
            <Icon icon={ArrowUpRight} size={17} aria-hidden />
          </SuggestionPrimitive.Trigger>
        )}
      </ThreadPrimitive.Suggestions>
    </div>
  );
}
