import { useState } from "react";

import { Copy, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

import { generateHmac } from "@/shared/lib/crypto";
import { Button } from "@/shared/ui/Button";
import { Code } from "@/shared/ui/Code";
import { Icon } from "@/shared/ui/Icon";
import { Paragraph } from "@/shared/ui/Paragraph";

import type {
  CopyStatus,
  FairPlayPanelProps,
  VerificationStatus,
} from "./FairPlayPanel.types";

import styles from "./FairPlayPanel.module.css";

export function FairPlayPanel({ moves, hash, computer }: FairPlayPanelProps) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<VerificationStatus>();
  const [copyStatus, setCopyStatus] = useState<CopyStatus>();
  const moveName = computer ? moves[computer.cpu].name : undefined;

  async function copyValue(value: string, success: "hashCopied" | "keyCopied") {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(success);
    } catch {
      setCopyStatus("copyError");
    }
  }

  function verifyCommitment() {
    if (!computer || !moveName) return;
    const actualHash = generateHmac(computer.key, moveName);
    setStatus(actualHash === hash ? "verified" : "mismatch");
  }

  return (
    <div className={styles.panel}>
      <div className={styles.title}>
        <Icon icon={ShieldCheck} size={18} />
        {t("proof")} · HMAC-SHA256
      </div>
      <div className={styles.row}>
        <Code data-testid="hash" className={styles.value}>
          {hash}
        </Code>
        <Button
          aria-label={t("fairPlay.copyHash")}
          title={t("fairPlay.copyHash")}
          onClick={() => copyValue(hash, "hashCopied")}
        >
          <Icon icon={Copy} size={16} />
        </Button>
      </div>
      {computer ? (
        <div className={styles.row}>
          <Paragraph className={styles.key}>
            {t("key")} <Code className={styles.value}>{computer.key}</Code>
          </Paragraph>
          <Button
            aria-label={t("fairPlay.copyKey")}
            title={t("fairPlay.copyKey")}
            onClick={() => copyValue(computer.key, "keyCopied")}
          >
            <Icon icon={Copy} size={16} />
          </Button>
        </div>
      ) : (
        <Paragraph className={styles.hint}>{t("hidden")}</Paragraph>
      )}
      <output className={styles.feedback}>
        {copyStatus && t("fairPlay." + copyStatus)}
      </output>
      {computer && (
        <div className={styles.verification}>
          <Button onClick={verifyCommitment}>{t("verify")}</Button>
          <output>{status && t(status)}</output>
        </div>
      )}
      <details className={styles.guide}>
        <summary>{t("fairPlay.howToVerify")}</summary>
        <ol>
          <li>{t("fairPlay.saveHash")}</li>
          <li>{t("fairPlay.calculator")}</li>
          {moveName && (
            <li>
              {t("fairPlay.originalName")}
              <Code className={styles.original}>{moveName}</Code>
            </li>
          )}
          <li>{t("fairPlay.compareHash")}</li>
        </ol>
      </details>
    </div>
  );
}
