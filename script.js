
"use strict";
const button = document.getElementById("helloBtn");

const greeting = document.getElementById("greeting");

button.addEventListener("click", () => {
    greeting.textContent = "Hello, World!";
    button.style.backgroundColor = "red";
    button.style.color = "white";
});
