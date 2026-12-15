// ========================================
// CYBERSHIELD - PASSWORD LAB
// ========================================

// 1. SELECT HTML ELEMENTS
const passwordInput = document.getElementById("passwordInput");
const togglePassword = document.getElementById("togglePassword");
const analyseBtn = document.getElementById("analyseBtn");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");
const passwordFeedback = document.getElementById("passwordFeedback");

// SHOW / HIDE PASSWORD
togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {

        // Show password
        passwordInput.type = "text";
        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye"></i>';
    } else {

        // Hide password
        passwordInput.type = "password";
        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i>';
    }
});

// 3. PASSWORD ANALYSIS FUNCTION
function analysePassword() {
    const password = passwordInput.value;

    // Check for empty input
    if (password.length === 0) {
        strengthText.textContent = "Please enter a password";
        strengthFill.style.width = "0%";
        passwordFeedback.textContent =
            "Enter a sample password to begin analysis.";
        return;
    }

    // 4. CHECK PASSWORD CHARACTERISTICS
    const checks = {
        length: password.length >= 12,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        symbol: /[^A-Za-z0-9]/.test(password)
    };

    // 5. CALCULATE SCORE
    let score = Object.values(checks).filter(Boolean).length;

    // 6. CHECK FOR COMMON WEAK PASSWORDS
    const commonPasswords = [
        "password",
        "password123",
        "123456",
        "12345678",
        "qwerty",
        "admin",
        "letmein"
    ];

    const isCommon = commonPasswords.includes(
        password.toLowerCase()
    );

    // Penalise obvious repeated characters
    const isRepeated = /^(.)\1+$/.test(password);

    // 7. DETERMINE PASSWORD STRENGTH
    let strength;
    let percentage;
    let colour;

    if (isCommon || isRepeated || score <= 2) {
        strength = "Weak";
        percentage = 25;
        colour = "#ef4444";
    } else if (score === 3 || score === 4) {
        strength = "Moderate";
        percentage = 65;
        colour = "#f59e0b";
    } else {
        strength = "Strong";
        percentage = 100;
        colour = "#4ade80";

    }

    // 8. UPDATE THE DOM
    strengthText.textContent = strength;
    strengthText.style.color = colour;
    strengthFill.style.width = percentage + "%";
    strengthFill.style.backgroundColor = colour;

    // 9. GENERATE RECOMMENDATIONS
    const recommendations = [];
    if (!checks.length) {
        recommendations.push(
            "Use at least 12 characters."
        );
    }

    if (!checks.uppercase) {
        recommendations.push(
            "Include uppercase letters."
        );
    }

    if (!checks.lowercase) {
        recommendations.push(
            "Include lowercase letters."
        );
    }

    if (!checks.number) {
        recommendations.push(
            "Include numbers."
        );
    }

    if (!checks.symbol) {
        recommendations.push(
            "Include special characters."
        );
    }

    if (isCommon) {
        recommendations.push(
            "This is a commonly used password. Avoid predictable passwords."
        );
    }

    if (isRepeated) {
        recommendations.push(
            "Avoid passwords made from repeated characters."
        );
    }

    // 10. DISPLAY RESULTS
    passwordFeedback.replaceChildren();
    const resultMessage = document.createElement("p");
    if (isCommon || isRepeated) {
        resultMessage.textContent =
            "Warning: This password has a highly predictable pattern.";

    } else if (recommendations.length === 0) {
        resultMessage.textContent =
            "All five basic checks passed. Consider using a unique passphrase.";

    } else {
        resultMessage.textContent =
            "Recommendations for improvement:";

    }
    passwordFeedback.appendChild(resultMessage);
    recommendations.forEach(function (recommendation) {
        const item = document.createElement("p");
        item.textContent = "• " + recommendation;
        passwordFeedback.appendChild(item);
    });
}

// 11. CONNECT BUTTON TO ANALYSIS FUNCTION
analyseBtn.addEventListener("click", analysePassword);

// 12. ANALYSE WHEN ENTER IS PRESSED
passwordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {

        analysePassword();

    }

});
console.log("CyberShield Password Lab loaded successfully!");
