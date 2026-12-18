import type { Move } from "@/entities/move";

export interface MoveChoiceProps {
  side: "user" | "cpu";
  move: Move;
  index: number;
}
