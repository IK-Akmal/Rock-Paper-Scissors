import type { Move } from "@/entities/move";

export interface MoveRowProps {
  move: Move;
  index: number;
  total: number;
  onRename: (id: string, name: string) => void;
  onMove: (id: string, targetIndex: number) => void;
  onRemove: (id: string) => void;
}
