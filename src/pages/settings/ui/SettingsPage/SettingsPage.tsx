import { useTranslation } from "react-i18next";

import { MoveEditor } from "@/widgets/move-editor";

import { useMoves } from "@/entities/move";

import { Heading } from "@/shared/ui/Heading";

import styles from "./SettingsPage.module.css";

export function SettingsPage() {
  const { moves, saveMoves } = useMoves();
  const { t } = useTranslation();

  return (
    <section className={styles.settings}>
      <Heading>{t("settingsPage.title")}</Heading>
      <MoveEditor initialMoves={moves} onSave={saveMoves} />
    </section>
  );
}
