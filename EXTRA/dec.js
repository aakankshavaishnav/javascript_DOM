let a = 0;

let h1 = document.getElementById("h1");
let inc = document.getElementById("inc");
let dec = document.getElementById("dec");

inc.addEventListener("click", incFunc);
function incFunc() {
    a++;
    h1.textContent = `${a}`;
}

dec.addEventListener("click", decFunc);
function decFunc() {
    a--;
    h1.textContent = `${a}`;
}

reset.addEventListener("click", resetfunc)
function resetfunc(){
    a=0
    h1.textContent=`${a}`
}


let box= document.querySelector(".box")
box.classList.add("active");
box.classList.add("highlight","shadow");

let
letthemeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});