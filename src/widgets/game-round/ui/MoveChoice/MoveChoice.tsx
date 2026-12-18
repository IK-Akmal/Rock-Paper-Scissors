import { useTranslation } from "react-i18next";

import { MoveIcon } from "@/entities/move";

import type { MoveChoiceProps } from "./MoveChoice.types";

import styles from "./MoveChoice.module.css";

export function MoveChoice({ side, move, index }: MoveChoiceProps) {
  const { t } = useTranslation();
  return (
    <div className={styles.choice} data-side={side}>
      <div className={styles.label}>{t(side)}</div>
      <MoveIcon id={move.id} index={index} className={styles.icon} large />
      <strong data-testid={side} className={styles.name}>
        {move.name}
      </strong>
    </div>
  );
}
