import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

import { LANGUAGES } from "@/shared/config";
import { Button } from "@/shared/ui/Button";
import { Icon } from "@/shared/ui/Icon";

import styles from "./LanguageSwitcher.module.css";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  return (
    <div role="group" aria-label={t("language")} className={styles.switcher}>
      <Icon icon={Globe} aria-hidden size={16} className={styles.globe} />
      {LANGUAGES.map((code) => (
        <Button
          key={code}
          lang={code}
          type="button"
          aria-pressed={i18n.language === code}
          className={styles.language}
          onClick={() => void i18n.changeLanguage(code)}
        >
          {code.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
