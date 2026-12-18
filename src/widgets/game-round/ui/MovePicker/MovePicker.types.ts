import type { Move } from "@/entities/move";

export interface MovePickerProps {
  moves: Move[];
  onSelect: (index: number) => void;
}
