const alertBox = document.querySelector("#alert-demo");
const buttons = document.querySelectorAll("[data-alert-style]");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        alertBox.className = "alert alert-" + button.dataset.alertStyle;
        alertBox.textContent = button.textContent + " alert selected.";
    });
});
