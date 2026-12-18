import type { Move } from "@/entities/move";

export interface MoveCardProps {
  move: Move;
  index: number;
  onSelect: () => void;
}
