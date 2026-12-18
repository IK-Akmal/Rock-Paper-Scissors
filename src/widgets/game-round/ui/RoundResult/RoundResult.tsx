import { RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/Button";
import { Heading } from "@/shared/ui/Heading";
import { Icon } from "@/shared/ui/Icon";

import { MoveChoice } from "../MoveChoice/MoveChoice";

import type { RoundResultProps } from "./RoundResult.types";

import styles from "./RoundResult.module.css";

export function RoundResult({ moves, result, onReplay }: RoundResultProps) {
  const { t } = useTranslation();
  const { playerIndex, computer, outcome } = result;

  return (
    <>
      <Heading aria-live="polite" className={styles[outcome]}>
        {t(outcome)}
      </Heading>
      <div aria-live="polite" className={styles.choices}>
        <div className="row row-cols-2 gx-2">
          <div>
            <MoveChoice
              side="user"
              move={moves[playerIndex]}
              index={playerIndex}
            />
          </div>
          <div>
            <MoveChoice
              side="cpu"
              move={moves[computer.cpu]}
              index={computer.cpu}
            />
          </div>
        </div>
      </div>
      <Button variant="primary" className={styles.replay} onClick={onReplay}>
        <Icon icon={RotateCcw} size={18} />
        {t("again")}
      </Button>
    </>
  );
}
