import { useTranslation } from "react-i18next";
import { useLocation } from "react-router";

import { Routes } from "@/shared/config";
import { Link } from "@/shared/ui/Link";

import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher";

import styles from "./AppHeader.module.css";

export function AppHeader() {
  const { pathname } = useLocation();
  const onSettings = pathname === Routes.Settings;

  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <Link to={Routes.Game} className={styles.logo}>
        {t("appHeader.logo")}
      </Link>
      <div className={styles.actions}>
        <LanguageSwitcher />
        <Link
          to={onSettings ? Routes.Game : Routes.Settings}
          className={styles.link}
        >
          {onSettings ? t("appHeader.toGame") : t("appHeader.settings")}
        </Link>
      </div>
    </header>
  );
}
