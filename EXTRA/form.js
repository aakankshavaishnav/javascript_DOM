
let form = document.getElementById("myForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let result = document.getElementById("result");

    if (name == "" || email == "" || password == "") {

        result.innerHTML = "Please fill all fields";

    }
    else {

        result.innerHTML =
            "Name: " + name + "<br>" +
            "Email: " + email + "<br>" +
            "Form submitted successfully!";

    }

});
