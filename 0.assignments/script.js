
// Assignment 1 - Change Text

let text = document.getElementById("text");
let btn1 = document.getElementById("btn1");

btn1.addEventListener("click", function() {
    text.innerHTML = "Welcome to JavaScript!";
});


// Assignment 2 - Change Style

let heading = document.getElementById("heading");
let btn2 = document.getElementById("btn2");

btn2.addEventListener("click", function() {
    heading.style.color = "white";
    heading.style.fontSize = "40px";
    heading.style.backgroundColor = "purple";
});


// Assignment 3 - Toggle Text and Color

let box3 = document.getElementById("box3");
let btn3 = document.getElementById("btn3");

let toggle = 0;

btn3.addEventListener("click", function() {

    if(toggle == 0) {
        box3.innerHTML = "Welcome!";
        box3.style.backgroundColor = "pink";
        toggle = 1;
    }
    else {
        box3.innerHTML = "Hello!";
        box3.style.backgroundColor = "lightblue";
        toggle = 0;
    }

});


// Assignment 4 - Character Counter

let userInput = document.getElementById("userInput");
let count = document.getElementById("count");

userInput.addEventListener("input", function() {

    let length = userInput.value.length;

    count.innerHTML = length;

    if(length > 40) {
        count.style.color = "red";
    }
    else {
        count.style.color = "green";
    }

});


// Assignment 5 - Form Submission

let form = document.getElementById("myForm");
let name = document.getElementById("name");
let message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    message.innerHTML = "Thank you " + name.value;

    name.value = "";

});


// Assignment 6 - Keyboard Color Changer

let box6 = document.getElementById("box6");

document.addEventListener("keydown", function(event) {

    if(event.code == "Space") {

        let color = "#" + Math.floor(Math.random() * 16777215).toString(16);

        box6.style.backgroundColor = color;

    }

});


// Assignment 7 - Counter App

let number = document.getElementById("number");

let value = 0;

document.getElementById("increase").addEventListener("click", function() {

    value++;
    number.innerHTML = value;

    if(value > 0) {
        number.style.color = "green";
    }

});

document.getElementById("decrease").addEventListener("click", function() {

    value--;
    number.innerHTML = value;

    if(value < 0) {
        number.style.color = "red";
    }
    else if(value > 0) {
        number.style.color = "green";
    }
    else {
        number.style.color = "black";
    }

});

document.getElementById("reset").addEventListener("click", function() {

    value = 0;
    number.innerHTML = value;
    number.style.color = "black";

});


// Assignment 8 - Light / Dark Mode

let modeBtn = document.getElementById("modeBtn");

let dark = false;

modeBtn.addEventListener("click", function() {

    if(dark == false) {

        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        modeBtn.innerHTML = "Light Mode";

        dark = true;

    }
    else {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

        modeBtn.innerHTML = "Dark Mode";

        dark = false;

    }

});


// Assignment 9 - Random Quote Generator

let quotes = [
    {
        text: "Believe in yourself",
        author: "Unknown"
    },
    {
        text: "Never give up",
        author: "Winston Churchill"
    },
    {
        text: "Dream big",
        author: "Unknown"
    }
];

let quote = document.getElementById("quote");
let author = document.getElementById("author");

document.getElementById("quoteBtn").addEventListener("click", function() {

    let random = Math.floor(Math.random() * quotes.length);

    quote.innerHTML = quotes[random].text;
    author.innerHTML = quotes[random].author;

});


// Assignment 10 - Todo List

let task = document.getElementById("task");
let add = document.getElementById("add");
let list = document.getElementById("list");

add.addEventListener("click", function() {

    if(task.value != "") {

        let li = document.createElement("li");

        li.innerHTML = task.value;

        let btn = document.createElement("button");

        btn.innerHTML = "Delete";

        li.appendChild(btn);

        list.appendChild(li);

        btn.addEventListener("click", function() {
            li.remove();
        });

        task.value = "";

    }

});
