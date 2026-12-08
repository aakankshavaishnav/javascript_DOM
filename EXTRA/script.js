
let boxes = document.querySelectorAll(".box");

let result = document.getElementById("result");

let startX = document.getElementById("startX");
let startO = document.getElementById("startO");

let turn = "";
let count = 0;
let gameOver = false;
let gameStarted = false;

let win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Start with X
startX.addEventListener("click", function() {
    turn = "X";
    gameStarted = true;
    result.textContent = "Player X Turn";
});
startX.addEventListener("mouseup",function(){
    startX.style.backgroundColor="yellow"

})
startX.addEventListener("mousedown",function(){
    startX.style.backgroundColor="green"
 
})

// Start with O
startO.addEventListener("click", function() {
    turn = "O";
    gameStarted = true;
    result.textContent = "Player O Turn";
});
startO.addEventListener("mousedown",function(){
    startO.style.backgroundColor="RED"
    console.log("mousemove triggered")
})
// Box click
boxes.forEach(function(box) {

    box.addEventListener("click", function() {

        if (gameStarted == false || gameOver == true || box.textContent !== "") {
            return;
        }

        box.textContent = turn;
        count++;

        checkWinner();

        if (gameOver == true) {
            return;
        }

        if (count === 9) {
            result.textContent = "Draw";
            gameOver = true;
            return;
        }

        if (turn === "X") {
            turn = "O";
        }
        else {
            turn = "X";
        }

        result.textContent = "Player " + turn + " Turn";

    });

});

// Check winner
function checkWinner() {

    for (let pattern of win) {

        let a = boxes[pattern[0]].textContent;
        let b = boxes[pattern[1]].textContent;
        let c = boxes[pattern[2]].textContent;

        if (a !== "" && a === b && b === c) {

            result.textContent = "Player " + turn + " Wins!";
            gameOver = true;
            return;

        }

    }

}

// Reset
document.getElementById("reset").addEventListener("click", function() {

    boxes.forEach(function(box) {
        box.textContent = "";
    });

    turn = "";
    count = 0;
    gameOver = false;
    gameStarted = false;

    result.textContent = "Choose X or O to start";

});
window.addEventListener
let inp=document.getElementById("inp")
inp.addEventListener("keydown",funciton(e)){
    if (e.key=="f")
    document.body.style.backgroundColor="yellow"
}