
let cell = document.getElementsByClassName("cell");
let reset = document.getElementById("reset");
let w = document.getElementById("winner");

let prev = "0";
let gameOver = false;

let winCondn = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

for (let i = 0; i < cell.length; i++) {

    cell[i].addEventListener("click", function () {

        if (cell[i].innerHTML != "" || gameOver == true) {
            return;
        }

        if (prev == "0") {
            cell[i].innerHTML = "X";
            prev = "X";
        } else {
            cell[i].innerHTML = "0";
            prev = "0";
        }

        win();
    });
}

function win() {

    for (let i = 0; i < winCondn.length; i++) {

        let a = cell[winCondn[i][0]].innerHTML;
        let b = cell[winCondn[i][1]].innerHTML;
        let c = cell[winCondn[i][2]].innerHTML;

        if (a != "" && a == b && b == c) {

            w.innerHTML = a + " is the winner";
            gameOver = true;
            return;
        }
    }

    let count = 0;

    for (let i = 0; i < cell.length; i++) {
        if (cell[i].innerHTML != "") {
            count++;
        }
    }

    if (count == 9) {
        w.innerHTML = "Match Draw!";
        gameOver = true;
    }
}

function resetFunc() {

    for (let i = 0; i < cell.length; i++) {
        cell[i].innerHTML = "";
    }

    prev = "0";
    gameOver = false;
    w.innerHTML = "";
}

reset.addEventListener("click", resetFunc);
