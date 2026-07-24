const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector(".status");
const restartBtn = document.getElementById("restart");


let currentPlayer = "X";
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


    currentPlayer = currentPlayer ==="X"?"O":"X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}


function restartGame(){
    currentPlayer="X";
    gameActive =true;

    for(let i =0;i< board.length;i++){
        board[i] ="";
    }

    cells.forEach(cell =>{
        cell.textContent =""; 
        cell.style.backgroundColor = "#1e293b";
    });

    statusText.textContent ="player X's Turn";
}