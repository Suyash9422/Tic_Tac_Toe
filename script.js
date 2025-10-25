let boxes = document.querySelectorAll('.box');
let resetBtn = document.getElementById('#reset-btn');
let exitBtn = document.getElementById('#exit-btn');
let turn1 = true; // true for X's turn, false for O's turn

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


const checkwinner=()=> {
    for (pattern of winPattern){
        let pos1 = boxes[pattern[0]].classList[1];
        let pos2 = boxes[pattern[1]].classList[1];
        let pos3 = boxes[pattern[2]].classList[1];

        if (pos1 != undefined && pos2 != undefined && pos3 != undefined){
            if( pos1=== pos2 && pos2=== pos3){
                alert(`${pos1 === 'x-img' ? "Player 1" : "Player 2"} wins!`);
            }
    }
}
}

boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (box.classList.contains('x-img') || box.classList.contains('o-img')) return;
        if (turn1) {
            box.classList.add('x-img');
            console.log('player1');
            turn1 = false;
        } else {
            box.classList.add('o-img');
            console.log('player2');
            turn1 = true;
        }
        checkwinner();
    });
});