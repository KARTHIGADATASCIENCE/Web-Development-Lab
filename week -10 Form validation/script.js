const form = document.getElementById("myForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    // Clear previous errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.getElementById("successMessage").textContent = "";

    // Name Validation
    const namePattern = /^[A-Za-z ]+$/;
    if (!namePattern.test(name.value.trim())) {
        document.getElementById("nameError").textContent =
            "Enter a valid name (letters only)";
        name.classList.add("error-input");
        isValid = false;
    } else {
        name.classList.remove("error-input");
        name.classList.add("success");
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value.trim())) {
        document.getElementById("emailError").textContent =
            "Enter a valid email";
        email.classList.add("error-input");
        isValid = false;
    } else {
        email.classList.remove("error-input");
        email.classList.add("success");
    }

    // Phone Validation
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone.value.trim())) {
        document.getElementById("phoneError").textContent =
            "Enter 10-digit phone number";
        phone.classList.add("error-input");
        isValid = false;
    } else {
        phone.classList.remove("error-input");
        phone.classList.add("success");
    }

    // Password Validation
    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordPattern.test(password.value)) {
        document.getElementById("passwordError").textContent =
            "Min 8 chars, upper, lower, number, special char";
        password.classList.add("error-input");
        isValid = false;
    } else {
        password.classList.remove("error-input");
        password.classList.add("success");
    }

    // Confirm Password
    if (confirmPassword.value !== password.value ||
        confirmPassword.value === "") {
        document.getElementById("confirmPasswordError").textContent =
            "Passwords do not match";
        confirmPassword.classList.add("error-input");
        isValid = false;
    } else {
        confirmPassword.classList.remove("error-input");
        confirmPassword.classList.add("success");
    }

    // Terms Validation
    if (!terms.checked) {
        document.getElementById("termsError").textContent =
            "You must accept the terms";
        isValid = false;
    }

    // Success
    if (isValid) {
        document.getElementById("successMessage").textContent =
            "Registration Successful!";
        form.reset();
        document.querySelectorAll("input").forEach(input => {
            input.classList.remove("success");
        });
    }
});
