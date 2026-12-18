import { useTranslation } from "react-i18next";

import { Paragraph } from "@/shared/ui/Paragraph";

import { useRound } from "../../model/useRound";
import { FairPlayPanel } from "../FairPlayPanel/FairPlayPanel";
import { MovePicker } from "../MovePicker/MovePicker";
import { RoundResult } from "../RoundResult/RoundResult";

import type { GameRoundProps } from "./GameRound.types";

import styles from "./GameRound.module.css";

export function GameRound({
  roundNumber,
  moves,
  displayMoves,
  onReplay,
}: GameRoundProps) {
  const { t } = useTranslation();
  const { round, selectMove } = useRound(moves);

  const roundCount = String(roundNumber).padStart(2, "0");

  function renderRound() {
    switch (round.phase) {
      case "error":
        return <Paragraph role="alert">{t("error")}</Paragraph>;

      case "ready":
        return (
          <>
            <MovePicker moves={displayMoves} onSelect={selectMove} />
            <FairPlayPanel moves={moves} hash={round.commitment.hash} />
          </>
        );

      case "finished":
        return (
          <>
            <RoundResult
              moves={displayMoves}
              result={round.result}
              onReplay={onReplay}
            />
            <FairPlayPanel
              moves={moves}
              hash={round.hash}
              computer={round.result.computer}
            />
          </>
        );
    }
  }

  return (
    <section className={styles.board}>
      <div className={styles.round}>
        {t("round")} {roundCount}
      </div>

      {renderRound()}
    </section>
  );
}
