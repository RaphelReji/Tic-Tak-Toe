const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector(".status");
const restartBtn = document.getElementById("restart");


let currentPlayer = "🐶";
let gameActive = true;

const board = ["", "", "", "", "", "", "", "", ""];



// All possible winning combinations

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


cells.forEach(cell=>{
    cell.addEventListener("click",cellClicked);
});

restartBtn.addEventListener("click",restartGame);

function cellClicked() {
    const index = this.dataset.index;


   if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] =currentPlayer;
    this.textContent = currentPlayer;

    
    checkWinner();

    if (gameActive) {
        currentPlayer = currentPlayer === "🐶" ? "😸" : "🐶";
        statusText.textContent = `Player ${currentPlayer}'s Turn`;
    }
}

function checkWinner() {
    let winnerFound = false;

    winPatterns.forEach(pattern => {
        const [a, b, c] = pattern;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            winnerFound = true;

            gameActive = false;

            statusText.textContent = ` Player ${board[a]} Wins!`;

            if(board[a]==="🐶"){
                xScore++;
                xScoreText.textContent = xScore;
      }
      else {
        oScore++;
        oScoreText.textContent =oScore;
      }

            cells[a].style.backgroundColor = "#22c55e";
            cells[b].style.backgroundColor = "#22c55e";
            cells[c].style.backgroundColor = "#22c55e";
        }
    });

    if (!winnerFound && !board.includes("")) {
        gameActive = false;
        statusText.textContent = " It's a Draw!";
        drawScore++;
drawScoreText.textContent = drawScore;
    }
}


function restartGame(){
    currentPlayer="🐶";
    gameActive =true;

    for(let i =0;i< board.length;i++){
        board[i] ="";
    }

    cells.forEach(cell =>{
        cell.textContent =""; 
        cell.style.backgroundColor = "rgb(240, 211, 157)";
    });

    statusText.textContent ="🐶's Turn";
}

const xScoreText = document.getElementById("xScore");
const oScoreText = document.getElementById("oScore");
const drawScoreText = document.getElementById("drawScore");


let xScore = 0;
let oScore = 0;
let drawScore =0;





const themeBtn =
document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light");
    themeBtn.textContent = "🌙";
} else {
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙";

    } else {

        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀️";
    }
});