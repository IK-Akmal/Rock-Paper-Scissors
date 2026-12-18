import type { Move } from "@/entities/move";

export interface MoveEditorProps {
  initialMoves: Move[];
  onSave: (moves: Move[]) => void;
}
