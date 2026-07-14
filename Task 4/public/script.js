const form = document.getElementById("registerForm");

const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const age = document.getElementById("age");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const about = document.getElementById("about");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const counter = document.getElementById("count");

// Character Counter
about.addEventListener("input", () => {
    counter.innerText = about.value.length;
});

// Show / Hide Password
function togglePassword() {

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }

}

// Password Strength
password.addEventListener("keyup", () => {

    let value = password.value;

    let strength = 0;

    if (value.length >= 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[a-z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    switch (strength) {

        case 0:
        case 1:
            strengthBar.style.width = "20%";
            strengthBar.style.background = "red";
            strengthText.innerHTML = "Weak Password";
            break;

        case 2:
            strengthBar.style.width = "40%";
            strengthBar.style.background = "orange";
            strengthText.innerHTML = "Fair Password";
            break;

        case 3:
            strengthBar.style.width = "60%";
            strengthBar.style.background = "gold";
            strengthText.innerHTML = "Good Password";
            break;

        case 4:
            strengthBar.style.width = "80%";
            strengthBar.style.background = "dodgerblue";
            strengthText.innerHTML = "Strong Password";
            break;

        case 5:
            strengthBar.style.width = "100%";
            strengthBar.style.background = "green";
            strengthText.innerHTML = "Very Strong Password";
            break;

    }

});

// Form Validation
form.addEventListener("submit", function (e) {

    let valid = true;

    // Name
    if (fullname.value.trim().length < 3) {

        document.getElementById("nameError").innerHTML =
            "Enter at least 3 characters";

        valid = false;

    } else {

        document.getElementById("nameError").innerHTML = "";

    }

    // Email

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.value.match(emailPattern)) {

        document.getElementById("emailError").innerHTML =
            "Invalid Email";

        valid = false;

    } else {

        document.getElementById("emailError").innerHTML = "";

    }

    // Phone

    let phonePattern = /^[6-9]\d{9}$/;

    if (!phone.value.match(phonePattern)) {

        document.getElementById("phoneError").innerHTML =
            "Enter valid 10-digit phone number";

        valid = false;

    } else {

        document.getElementById("phoneError").innerHTML = "";

    }

    // Age

    if (age.value < 18) {

        document.getElementById("ageError").innerHTML =
            "Age must be 18 or above";

        valid = false;

    } else {

        document.getElementById("ageError").innerHTML = "";

    }

    // Confirm Password

    if (password.value !== confirmPassword.value) {

        document.getElementById("confirmError").innerHTML =
            "Passwords do not match";

        valid = false;

    } else {

        document.getElementById("confirmError").innerHTML = "";

    }

    // Password Length

    if (password.value.length < 8) {

        alert("Password should contain at least 8 characters.");

        valid = false;

    }
    if (valid) {
    alert("Registration Successful!");
    }

    if (!valid) {

        e.preventDefault();

    }

});

// Live Password Match
confirmPassword.addEventListener("keyup", () => {

    if (password.value === confirmPassword.value) {

        document.getElementById("confirmError").style.color = "lime";
        document.getElementById("confirmError").innerHTML =
            "✔ Password Matched";

    } else {

        document.getElementById("confirmError").style.color = "red";
        document.getElementById("confirmError").innerHTML =
            "✖ Password Doesn't Match";

    }

});

// Phone Only Numbers
phone.addEventListener("input", () => {

    phone.value = phone.value.replace(/[^0-9]/g, "");

});

// Welcome Animation
window.onload = () => {

    document.querySelector(".glass-card").style.transform = "scale(1)";
};