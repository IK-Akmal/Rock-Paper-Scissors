export function determineWinner(
  playerIndex: number,
  computerIndex: number,
  moveCount: number,
) {
  const distance = (playerIndex - computerIndex + moveCount) % moveCount;
  if (distance === 0) return "draw";
  const winningRange = Math.floor(moveCount / 2);
  return distance <= winningRange ? "win" : "lose";
}
