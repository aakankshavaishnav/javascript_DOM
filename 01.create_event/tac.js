
let btn = document.getElementsByClassName("btn");

let wincond = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let prev = "0";
let gameOver = false;

// Check winner function

function checkWinner() {

    for (let i = 0; i < wincond.length; i++) {

        let a = wincond[i][0];
        let b = wincond[i][1];
        let c = wincond[i][2];

        if (
            btn[a].innerHTML !== "" &&
            btn[a].innerHTML === btn[b].innerHTML &&
            btn[b].innerHTML === btn[c].innerHTML
        ) {
            alert(btn[a].innerHTML + " Wins!");
            gameOver = true;
            return;
        }
    }

    // Check draw

    let count = 0;

    for (let i = 0; i < btn.length; i++) {
        if (btn[i].innerHTML !== "") {
            count++;
        }
    }

    if (count === 9) {
        alert("Match Draw!");
        gameOver = true;
    }
}

// Click function

function clickfunc() {

    if (this.innerHTML === "" && gameOver === false) {

        if (prev === "0") {
            this.innerHTML = "X";
            prev = "X";
        }
        else {
            this.innerHTML = "0";
            prev = "0";
        }

        checkWinner();
    }
}

// Add click event

for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", clickfunc);
}

// Reset

let reset = document.getElementById("reset");

reset.addEventListener("click", function() {

    for (let i = 0; i < btn.length; i++) {
        btn[i].innerHTML = "";
    }

    prev = "0";
    gameOver = false;

});
