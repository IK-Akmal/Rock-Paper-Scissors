import { useTranslation } from "react-i18next";

import { MoveEditor } from "@/widgets/move-editor";

import { useMoves, useSaveMoves } from "@/entities/move";

import { Heading } from "@/shared/ui/Heading";

import styles from "./SettingsPage.module.css";

export function SettingsPage() {
  const moves = useMoves();
  const saveMoves = useSaveMoves();
  const { t } = useTranslation();

  return (
    <section className={styles.settings}>
      <Heading>{t("settingsPage.title")}</Heading>
      <MoveEditor initialMoves={moves} onSave={saveMoves} />
    </section>
  );
}
