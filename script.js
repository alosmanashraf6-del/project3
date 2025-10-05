const board = document.getElementById("board");
const statusDiv = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

let currentPlayer = "X";
let cells = Array(9).fill(null);
let gameActive = true;

// Winning combinations
const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6]              // diagonals
];

// Create cells
function createBoard() {
  board.innerHTML = "";
  cells = Array(9).fill(null);
  gameActive = true;
  currentPlayer = "X";
  statusDiv.textContent = "Player X's turn";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    board.appendChild(cell);
  }
}

// Handle click
board.addEventListener("click", (e) => {
  if (!gameActive) return;
  const cell = e.target;
  const index = cell.dataset.index;

  if (!cell.classList.contains("cell") || cells[index]) return;

  cells[index] = currentPlayer;
  cell.textContent = currentPlayer;

  if (checkWin(currentPlayer)) {
    statusDiv.textContent = `🎉 Player ${currentPlayer} Wins!`;
    gameActive = false;
    return;
  }

  if (cells.every(cell => cell)) {
    statusDiv.textContent = "🤝 It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusDiv.textContent = `Player ${currentPlayer}'s turn`;
});

// Check winner
function checkWin(player) {
  return winningCombos.some(combo =>
    combo.every(index => cells[index] === player)
  );
}

// Restart
restartBtn.addEventListener("click", createBoard);

// Init
createBoard();