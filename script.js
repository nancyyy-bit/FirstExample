
const button = document.getElementById("tip");

const message = document.getElementById("message");

button.addEventListener("click", () => {
    message.innerHTML = "Visit the library.";
});
