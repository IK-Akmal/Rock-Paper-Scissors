export { DEFAULT_MOVES, MIN_MOVES } from "./config/constants";

export { addMove } from "./lib/addMove";
export { reorderMoves } from "./lib/reorderMoves";
export { validateMoves } from "./lib/validateMoves";

export { SaveMovesContext } from "./model/actions/SaveMovesContext";
export { useSaveMoves } from "./model/actions/useSaveMoves";
export { determineWinner } from "../../../domain/game";
export type { Move } from "./model/types";
export { useLocalizedMoves } from "./model/useLocalizedMoves";
export { MoveValueContext } from "./model/value/MoveValueContext";
export { useMoves } from "./model/value/useMoves";

export { MoveIcon } from "./ui/MoveIcon/MoveIcon";
