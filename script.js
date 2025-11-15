// Get all the HTML elements we need
const board = document.getElementById('game-board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status-text');
const restartButton = document.getElementById('restart-button');

let currentPlayer = 'X';
let gameActive = true;
// This array will track the game state
let gameState = ["", "", "", "", "", "", "", "", ""];

// All possible winning combinations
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

// Function to handle a player's click
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // If the cell is already taken or the game is over, do nothing
    if (gameState[clickedCellIndex] !== "" || !gameActive) {
        return;
    }

    // Update the game state
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase()); // Adds 'x' or 'o' class

    // Check if we won
    checkWinner();

    // If the game is still active, switch the player
    if (gameActive) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusText.textContent = `${currentPlayer}'s turn`;
    }
}

// Function to check for a winner
function checkWinner() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];

        if (a === '' || b === '' || c === '') {
            continue; // Go to the next combination
        }
        if (a === b && b === c) {
            roundWon = true; // We have a winner!
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `Player ${currentPlayer} has won!`;
        gameActive = false;
        return;
    }

    // Check for a draw (if all cells are filled)
    if (!gameState.includes("")) {
        statusText.textContent = `It's a draw!`;
        gameActive = false;
        return;
    }
}

// Function to restart the game
function restartGame() {
    gameActive = true;
    currentPlayer = 'X';
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = `${currentPlayer}'s turn`;

    // Clear all X's and O's from the board
    cells.forEach(cell => {
        cell.classList.remove('x');
        cell.classList.remove('o');
    });
}

// Add event listeners to the cells and button
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartButton.addEventListener('click', restartGame);