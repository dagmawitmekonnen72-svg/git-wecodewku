const form = document.getElementById("form");
const displayText = document.getElementById("heading")
const b = document.getElementById("b")
b.style.background = "yellow"

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const userPassword = document.getElementById("password").value;
    if (userPassword.length < 6) {
        displayText.textContent = "your password is weak"
    }
    else if (userpassword.length < 10) {
        displayText.textContent = "your password is medium"
    }
});