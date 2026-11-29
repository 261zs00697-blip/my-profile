document.addEventListener("DOMContentLoaded", function() {

    const button = document.getElementById("messageButton");
    const message = document.getElementById("message");

    button.addEventListener("click", function() {
        message.textContent = "プロフィールを見てくれてありがとう！";
    });

    const today = new Date();

    document.getElementById("today").textContent =
        "TODAY : " +
        today.getFullYear() + "/" +
        (today.getMonth() + 1) + "/" +
        today.getDate();

});


