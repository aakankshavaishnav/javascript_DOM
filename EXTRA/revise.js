// let a=document.querySelector(".para")
// a.textContent="welcome to dom class"
// console.log(a)

// let b=document.getElementsByClassName("para")
// console.log(b[0])


// let elements = document.querySelectorAll(".para");

// console.log(elements[0]); // p
// console.log(elements[1]); // div
// console.log(elements[2]); // h1


// // FIVE WAYS TO SELECT ELEMENTS IN DOM

// // 1. getElementById    
// let a= document.getElementById("h1")
// console.log(a)

// // 2. getElementsByClassName
// let b=document.getElementsByClassName("para")
// console.log(b[0])

// // 3. getElementsByTagName
// let c=document.getElementsByTagName("p")
// console.log(c[0])   

// // 4. querySelector
// let d=document.querySelector(".para")
// console.log(d)       

// // 5. querySelectorAll
// let e=document.querySelectorAll(".para")
// console.log(e[0])   

let f=document.getElementById("btn")
console.log(f)
btn.addEventListener("click",clickfunc)
function clickfunc(){
    btn.style.backgroundColor="yellow"
    btn.style.color="red"
}

let a = document.getElementById("h");

console.log(a);
let follow=document.getElementsByClassName("follow")
console.log(follow[0])
a.addEventListener("mouseup", clickfunc);

function clickfunc() {
    a.style.backgroundColor = "blue";
    // a.style.color = "red";
    a.style.color="yellow"
    follow[0].innerHTML="follow up and down"
    follow[0].style.color="red"
    follow[0].style.backgroundColor="yellow"
}
