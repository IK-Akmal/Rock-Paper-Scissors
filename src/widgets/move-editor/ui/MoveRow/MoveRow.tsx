import { ArrowDown, ArrowUp, GripVertical, X } from "lucide-react";
import type { DragEvent } from "react";
import { useTranslation } from "react-i18next";

import { MIN_MOVES } from "@/entities/move";

import { Button } from "@/shared/ui/Button";
import { Icon } from "@/shared/ui/Icon";
import { Input } from "@/shared/ui/Input";

import type { MoveRowProps } from "./MoveRow.types";

import styles from "./MoveRow.module.css";

export function MoveRow({
  move,
  index,
  total,
  onRename,
  onMove,
  onRemove,
}: MoveRowProps) {
  const { t } = useTranslation();

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const draggedId = event.dataTransfer.getData("move");
    onMove(draggedId, index);
  }

  return (
    <div
      className={styles.row}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
    >
      <span
        draggable
        onDragStart={(event) => event.dataTransfer.setData("move", move.id)}
        className={styles.handle}
      >
        <Icon icon={GripVertical} />
      </span>
      <Input
        className={styles.input}
        aria-label={t("move") + " " + (index + 1)}
        value={move.name}
        onChange={(event) => onRename(move.id, event.target.value)}
      />
      <Button
        disabled={index === 0}
        aria-label={t("Up")}
        onClick={() => onMove(move.id, index - 1)}
      >
        <Icon icon={ArrowUp} />
      </Button>
      <Button
        disabled={index === total - 1}
        aria-label={t("Down")}
        onClick={() => onMove(move.id, index + 1)}
      >
        <Icon icon={ArrowDown} />
      </Button>
      <Button
        disabled={total <= MIN_MOVES}
        aria-label={t("Remove")}
        onClick={() => onRemove(move.id)}
      >
        <Icon icon={X} />
      </Button>
    </div>
  );
}
