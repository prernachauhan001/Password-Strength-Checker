const password = document.getElementById("password");
const strength = document.getElementById("strength");
const bar = document.getElementById("strength-bar");
const toggle = document.getElementById("toggle");

function calculateStrength(value) {
    let score = 0;

    if (value.length >= 8) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    return score;
}

function updateRequirement(id, valid) {
    const item = document.getElementById(id);

    if (valid) {
        item.style.color = "green";
    } else {
        item.style.color = "#666666";
    }
}

password.addEventListener("input", function () {
    const score = calculateStrength(password.value);

    bar.style.width = (score * 20) + "%";

    if (score <= 2) {
        bar.style.background = "red";
    } else if (score <= 4) {
        bar.style.background = "orange";
    } else {
        bar.style.background = "green";
    }

    if (password.value.length === 0) {
        strength.textContent = "";
    } else if (score <= 2) {
        strength.textContent = "Weak password";
    } else if (score <= 4) {
        strength.textContent = "Medium password";
    } else {
        strength.textContent = "Strong password";
    }

    updateRequirement("length", password.value.length >= 8);
    updateRequirement("lower", /[a-z]/.test(password.value));
    updateRequirement("upper", /[A-Z]/.test(password.value));
    updateRequirement("number", /[0-9]/.test(password.value));
    updateRequirement("special", /[^A-Za-z0-9]/.test(password.value));
        document.getElementById("counter").textContent =
        "Characters: " + password.value.length;
});

toggle.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "Hide Password";
    } else {
        password.type = "password";
        toggle.textContent = "Show Password";
    }
});
const clearButton = document.getElementById("clear");

clearButton.addEventListener("click", function () {
    password.value = "";
    password.dispatchEvent(new Event("input"));
    password.focus();
});