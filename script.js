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
        
    })
})