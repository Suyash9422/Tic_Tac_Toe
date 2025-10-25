let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset-btn');
let exitBtn = document.querySelector('#exit-btn');
let turn1 = true; // true for X's turn, false for O's turn
let newBtn = document.querySelector('#new-btn');
let message = document.querySelector('#message');
let msgContainer = document.querySelector('.msg-container');
let gameOver =false; // To track if the game is over


const resetGame =() => {
    turn1 = true;
    gameOver = false; // Reset game over status
    msgContainer.classList.add('hide'); 
    boxes.forEach((box) => {
        box.classList.remove('Player1');
        box.classList.remove('Player2');
    })
}

const winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const showWinner = (winner) => {
    message.innerText = `Congratulations !!!! ${winner} wins the game.`;
    msgContainer.classList.remove('hide');  
}

const checkwinner=()=> {
    for (pattern of winPattern){
        let pos1 = boxes[pattern[0]].classList[1];
        let pos2 = boxes[pattern[1]].classList[1];
        let pos3 = boxes[pattern[2]].classList[1];

        if (pos1 != undefined && pos2 != undefined && pos3 != undefined){
            if( pos1=== pos2 && pos2=== pos3){
                gameOver =true; // Set game over to true
                showWinner(pos1);
            }
    }
}
}

boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (gameOver) return; // Do nothing if the game is over
        if (box.classList.contains('Player1') || box.classList.contains('Player2')) return;
        if (turn1) {
            box.classList.add('Player1');
            console.log('player1');
            turn1 = false;
        } else {
            box.classList.add('Player2');
            console.log('player2');
            turn1 = true;
        }
        checkwinner();
    });
});

resetBtn.addEventListener('click',resetGame);
newBtn.addEventListener('click',resetGame);