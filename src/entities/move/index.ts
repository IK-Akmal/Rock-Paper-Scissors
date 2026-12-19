export { DEFAULT_MOVES } from "./config/constants";

export { addMove } from "./lib/addMove";
export { reorderMoves } from "./lib/reorderMoves";

export { SaveMovesContext } from "./model/actions/SaveMovesContext";
export { useSaveMoves } from "./model/actions/useSaveMoves";
export type { Move } from "./model/types";
export { useLocalizedMoves } from "./model/useLocalizedMoves";
export { MoveValueContext } from "./model/value/MoveValueContext";
export { useMoves } from "./model/value/useMoves";

export { MoveIcon } from "./ui/MoveIcon/MoveIcon";

export {
  determineWinner,
  MIN_MOVES,
  validateMoves,
} from "../../../domain/game";
