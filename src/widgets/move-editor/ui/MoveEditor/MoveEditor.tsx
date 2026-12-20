import { useMemo, useState } from "react";

import { useTranslation } from "react-i18next";

import {
  addMove,
  DEFAULT_MOVES,
  type Move,
  reorderMoves,
  useLocalizedMoves,
  validateMoves,
} from "@/entities/move";

import { Button } from "@/shared/ui/Button";
import { Paragraph } from "@/shared/ui/Paragraph";
import { Toast } from "@/shared/ui/Toast";

import { MoveRow } from "../MoveRow/MoveRow";

import type { MoveEditorProps } from "./MoveEditor.types";

import styles from "./MoveEditor.module.css";

export function MoveEditor({ initialMoves, onSave }: MoveEditorProps) {
  const { t } = useTranslation();

  const [draft, setDraft] = useState(initialMoves);
  const [saved, setSaved] = useState(false);

  const displayMoves = useLocalizedMoves(draft);

  const hasChanges = useMemo(
    () =>
      draft.length !== initialMoves.length ||
      draft.some(
        (move, index) =>
          move.id !== initialMoves[index].id ||
          move.name.trim() !== initialMoves[index].name,
      ),
    [draft, initialMoves],
  );

  const isValid =
    validateMoves(draft.map((move) => move.name)) &&
    validateMoves(displayMoves.map((move) => move.name));
  const canSave = isValid && hasChanges;

  function updateDraft(moves: Move[]) {
    setDraft(moves);
    setSaved(false);
  }

  function renameMove(id: string, name: string) {
    updateDraft(
      draft.map((move) => (move.id === id ? { ...move, name } : move)),
    );
  }

  function moveTo(id: string, targetIndex: number) {
    const sourceIndex = draft.findIndex((move) => move.id === id);
    if (sourceIndex < 0 || sourceIndex === targetIndex) return;
    updateDraft(reorderMoves(draft, sourceIndex, targetIndex));
  }

  function removeMove(id: string) {
    updateDraft(draft.filter((move) => move.id !== id));
  }

  function saveChanges() {
    const trimmedMoves = draft.map((move) => ({
      ...move,
      name: move.name.trim(),
    }));
    onSave(trimmedMoves);
    setDraft(trimmedMoves);
    setSaved(true);
  }

  function addNewMove() {
    updateDraft(addMove(draft));
  }

  function resetMoves() {
    updateDraft(DEFAULT_MOVES);
  }

  return (
    <>
      <Paragraph>{t("order", { n: Math.floor(draft.length / 2) })}</Paragraph>
      {displayMoves.map((move, index) => (
        <MoveRow
          move={move}
          index={index}
          key={move.id}
          onMove={moveTo}
          total={draft.length}
          onRename={renameMove}
          onRemove={removeMove}
        />
      ))}
      {!isValid && (
        <Paragraph role="alert" className={styles.error}>
          {t("invalid")}
        </Paragraph>
      )}
      <div className={styles.actions}>
        <Button onClick={addNewMove}>+ {t("add")}</Button>
        <Button onClick={resetMoves}>{t("reset")}</Button>
        <Button variant="primary" disabled={!canSave} onClick={saveChanges}>
          {t("save")}
        </Button>
      </div>
      {saved && <Toast message={t("saved")} onClose={() => setSaved(false)} />}
    </>
  );
}
