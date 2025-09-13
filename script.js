const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const exitBtn = document.getElementById('exitBtn');
const playerXInput = document.getElementById('playerX');
const playerOInput = document.getElementById('playerO');

let playerXName = "Player X";
let playerOName = "Player O";
let currentPlayer = 'X';
let gameActive = false; // only active after Start
let paused = false;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleCellClick(e) {
  if (!gameActive || paused) return;

  const cell = e.target;
  const index = cell.getAttribute('data-index');

  if (gameState[index] !== "") return;

  gameState[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add('taken');

  checkResult();
}

function checkResult() {
  let roundWon = false;
  for (let i = 0; i < winningConditions.length; i++) {
    const [a, b, c] = winningConditions[i];
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    const winnerName = currentPlayer === 'X' ? playerXName : playerOName;
    statusText.textContent = `${winnerName} wins!`;
    gameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  const nextName = currentPlayer === 'X' ? playerXName : playerOName;
  statusText.textContent = `${nextName}'s turn (${currentPlayer})`;
}

function startGame() {
  playerXName = playerXInput.value.trim() || "Player X";
  playerOName = playerOInput.value.trim() || "Player O";
  currentPlayer = 'X';
  gameState = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove('taken');
  });
  paused = false;
  gameActive = true;
  statusText.textContent = `${playerXName}'s turn (X)`;
}

function pauseGame() {
  if (!gameActive) return;
  paused = !paused;
  statusText.textContent = paused ? "Game paused" : `${(currentPlayer === 'X' ? playerXName : playerOName)}'s turn (${currentPlayer})`;
}

function exitGame() {
  // simplest: reload the page to reset everything
  window.location.reload();
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);
exitBtn.addEventListener('click', exitGame);
