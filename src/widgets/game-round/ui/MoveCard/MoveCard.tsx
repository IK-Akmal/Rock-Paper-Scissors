import { MoveIcon } from "@/entities/move";

import type { MoveCardProps } from "./MoveCard.types";

import styles from "./MoveCard.module.css";

export function MoveCard({ move, index, onSelect }: MoveCardProps) {
  return (
    <button
      type="button"
      aria-label={move.name}
      onClick={onSelect}
      className={styles.card}
    >
      <small className={styles.number}>
        {String(index + 1).padStart(2, "0")}
      </small>
      <MoveIcon id={move.id} index={index} className={styles.icon} />
      <strong className={styles.name}>{move.name}</strong>
    </button>
  );
}
