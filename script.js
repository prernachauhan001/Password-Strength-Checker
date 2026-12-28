console.log("Password checker JavaScript loaded");
console.log("JavaScript connected successfully");
const password = document.getElementById("password");

password.addEventListener("input", function () {
    console.log("Password length:", password.value.length);
});