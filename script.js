const cells=document.querySelectorAll(".cell");
const statusText =document.querySelector(".status");
const restartBtn = document.getElementById("restart");


let currentPlayer = "x";
let gameActive = true;

const board = ["", "", "", "", "", "", "", "", ""];


cells.forEach(cell=>{
    cell.addEventListener("click",cellClicked);
});

restartBtn.addEventListener("click",restartGame);

function cellClicked(){
    const index = this.dataset.index;


    if(board[index]!==""||!gameActive){
        return;
    }

    board[index] =currentPlayer;
    this.textContent = currentPlayer;


    currentPlayerPlayer = currentPlayer ==="X"?"O":"X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

}