document.getElementById("myForm").onsubmit = function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let error = document.getElementById("error");

    error.textContent = "";
    error.style.color = "red";

    if (name === "" || email === "" || password === "") {
        error.textContent = "All fields are required.";
        return;
    }

    error.style.color = "green";
    error.textContent = "Form submitted successfully!";
};
