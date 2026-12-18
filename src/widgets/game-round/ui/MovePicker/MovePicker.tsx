import classNames from "classnames";
import { useTranslation } from "react-i18next";

import { Heading } from "@/shared/ui/Heading";
import { Paragraph } from "@/shared/ui/Paragraph";

import { MoveCard } from "../MoveCard/MoveCard";

import type { MovePickerProps } from "./MovePicker.types";

import styles from "./MovePicker.module.css";

export function MovePicker({ moves, onSelect }: MovePickerProps) {
  const { t } = useTranslation();
  return (
    <>
      <Heading aria-live="polite">{t("gamePage.title")}</Heading>
      <Paragraph className={styles.hint}>{t("hint")}</Paragraph>
      <div
        role="group"
        aria-label={t("gamePage.title")}
        className={classNames("row g-0 justify-content-center", styles.options)}
      >
        {moves.map((move, index) => (
          <div key={move.id} className="col-auto d-flex">
            <MoveCard
              move={move}
              index={index}
              onSelect={() => onSelect(index)}
            />
          </div>
        ))}
      </div>
    </>
  );
}
