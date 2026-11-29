

const button = document.getElementById("messageButton");
const message = document.getElementById("message");

button.addEventListener("click", function() {
    message.textContent =
        "Welcome to my profile! Thank you for visiting.";
});

const today = new Date();

document.getElementById("today").textContent =
    "TODAY : " + today.getFullYear() + "/" +
    (today.getMonth() + 1) + "/" +
    today.getDate();
