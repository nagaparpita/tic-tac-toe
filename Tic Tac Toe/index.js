const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const resetButton = document.getElementById("reset");

let currentPlayer = "X";
let gameOver = false;

let board = ["", "", "", "", "", "", "", ""];

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


// =========================
// CELL CLICK
// =========================

cells.forEach(function(cell) {

    cell.addEventListener("click", function() {

        const index = cell.dataset.index;

        // Don't allow move after game ends
        if (gameOver) {
            return;
        }

        // Don't allow clicking occupied cell
        if (board[index] !== "") {
            return;
        }

        // Store player move
        board[index] = currentPlayer;

        // Show X or O
        cell.textContent = currentPlayer;

        // Check game
        checkGame();

    });

});


// =========================
// CHECK GAME
// =========================

function checkGame() {

    // Check all winning patterns
    for (let pattern of winningPatterns) {

        const a = pattern[0];
        const b = pattern[1];
        const c = pattern[2];

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            // Player won
            gameOver = true;

            status.textContent = "Player " + currentPlayer + " Wins!";

            // Highlight winning cells
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            return;
        }
    }


    // Check draw
    if (!board.includes("")) {

        gameOver = true;

        status.textContent = "It's a Draw!";

        return;
    }


    // Change player
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    status.textContent = "Player " + currentPlayer + "'s Turn";
}


// =========================
// RESTART GAME
// =========================

resetButton.addEventListener("click", function() {

    // Reset board
    board = ["", "", "", "", "", "", "", ""];

    // Reset player
    currentPlayer = "X";

    // Allow game again
    gameOver = false;

    // Reset status
    status.textContent = "Player X's Turn";

    // Clear every cell
    cells.forEach(function(cell) {

        cell.textContent = "";

        cell.classList.remove("winner");

    });

});