import type { Move } from "@/entities/move";

import type { RevealedMove } from "../../model/types";

export interface FairPlayPanelProps {
  moves: Move[];
  hash: string;
  computer?: RevealedMove;
}
export type VerificationStatus = "verified" | "mismatch";
export type CopyStatus = "hashCopied" | "keyCopied" | "copyError";
