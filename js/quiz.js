// ========================================
// 1. CYBERSHIELD SECURITY QUIZ
// ========================================

// Our question bank
const questions = [
    {
        question: "What is the main purpose of HTTPS?",
        options: [
            "To encrypt data sent between a browser and a website",
            "To guarantee that a website is legitimate",
            "To remove malware from a computer",
            "To block every phishing attack"
        ],
        correctAnswer: 0,
        explanation: "HTTPS encrypts the connection between your browser and the website. However, it does not guarantee that the website itself is trustworthy."
    },
    {
        question: "What is phishing?",
        options: [
            "A method of improving network speed",
            "A deceptive attempt to steal information or trick someone into an unsafe action",
            "A technique for encrypting files",
            "A process for updating computer software"
        ],
        correctAnswer: 1,
        explanation: "Phishing uses deceptive messages, websites, or other methods to trick people into revealing sensitive information or taking unsafe actions."
    },
    {
        question: "Which password is the strongest choice?",
        options: [
            "password123",
            "yourname2026",
            "A long, unique password that is difficult to guess",
            "The same password used on every account"
        ],
        correctAnswer: 2,
        explanation: "A long, unique password is harder to guess and limits the damage if another account is compromised. A password manager can help you create and store unique passwords."
    },
    {
        question: "What is the primary role of a firewall?",
        options: [
            "To repair damaged computer hardware",
            "To monitor and control network traffic using security rules",
            "To create strong passwords automatically",
            "To recover deleted files"
        ],
        correctAnswer: 1,
        explanation: "A firewall monitors and controls incoming and outgoing network traffic according to defined security rules."
    },
    {
        question: "What does multi-factor authentication (MFA) require?",
        options: [
            "Using two or more different types of authentication factors",
            "Using the same password twice",
            "Changing your password every hour",
            "Creating two usernames for one account"
        ],
        correctAnswer: 0,
        explanation: "MFA combines different factor types, such as something you know (a password) and something you have (an authenticator device). Two passwords alone are not two different factor types."
    },
    {
        question: "You receive an email attachment from an unknown sender claiming to contain an urgent invoice. What should you do?",
        options: [
            "Open it immediately to confirm what the invoice contains",
            "Forward it to your colleagues to check if they recognise it",
            "Avoid opening it and verify the sender through a trusted channel",
            "Download it first and scan it only if something looks suspicious"
        ],
        correctAnswer: 2,
        explanation: "Unexpected attachments from unknown senders may contain malware. Avoid opening them and verify the sender through a trusted channel. Never rely only on how convincing an email looks."
    },
    {
        question: "You are connected to public Wi-Fi at an airport. Which action is the safest?",
        options: [
            "Access sensitive accounts freely because public Wi-Fi is password-protected",
            "Avoid sensitive transactions and use a trusted VPN when appropriate",
            "Disable your device firewall to improve connection speed",
            "Share files with nearby devices to test the network"
        ],
        correctAnswer: 1,
        explanation: "Public Wi-Fi networks can expose users to security risks. Avoid sensitive activities on untrusted networks, use HTTPS websites, and consider a reputable VPN. A Wi-Fi password does not automatically make a network trustworthy."
    },
    {
        question: "Why is installing software security updates important?",
        options: [
            "They permanently prevent every possible cyberattack",
            "They make antivirus software unnecessary",
            "They only improve the appearance of applications",
            "They fix known vulnerabilities that attackers could exploit"
        ],
        correctAnswer: 3,
        explanation: "Security updates often contain patches that fix known vulnerabilities. Installing updates promptly helps reduce the opportunities attackers have to exploit weaknesses in your software."
    },
    {
        question: "A caller claims to be from your bank and pressures you to reveal your OTP to prevent your account from being blocked. What is this an example of?",
        options: [
            "Social engineering",
            "Network segmentation",
            "Data encryption",
            "Software patching"
        ],
        correctAnswer: 0,
        explanation: "Social engineering manipulates people into revealing sensitive information or performing unsafe actions. Never disclose your OTP, even to someone claiming to represent your bank. Contact your bank through its official channels."
    },
    {
        question: "What does the principle of least privilege mean in cybersecurity?",
        options: [
            "Every employee should have administrator access",
            "Users should share accounts to reduce the number of permissions needed",
            "Users should receive only the access permissions necessary for their responsibilities",
            "All user accounts should have identical permissions"
        ],
        correctAnswer: 2,
        explanation: "The principle of least privilege means giving users and systems only the minimum permissions required to perform their tasks. This reduces the damage that can result from compromised accounts or mistakes."
    }
];

// ========================================
// 2. CONNECT TO HTML ELEMENTS
// ========================================

const questionProgress = document.getElementById("questionProgress");
const quizScore = document.getElementById("quizScore");
const quizProgressFill = document.getElementById("quizProgressFill");

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");

const quizFeedback = document.getElementById("quizFeedback");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackText = document.getElementById("feedbackText");

const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const quizContainer = document.querySelector(".quiz-container");
const quizResults = document.getElementById("quizResults");
const finalScore = document.getElementById("finalScore");
const restartQuizBtn = document.getElementById("restartQuizBtn");


// ========================================
// 3. DISPLAY THE CURRENT QUESTION
// ========================================

let currentQuestionIndex = 0;
let score = 0;

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    // Display the question and progress
    questionText.textContent = currentQuestion.question;
    questionProgress.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    quizScore.textContent = score;

    // Reset the answer area
    answerOptions.replaceChildren();

    // Hide previous feedback
    quizFeedback.hidden = true;

    // Lock the next button until an answer is selected
    nextQuestionBtn.disabled = true;
    nextQuestionBtn.innerHTML =
        'Next Question <i class="fa-solid fa-arrow-right"></i>';

    // Display each answer as a button
    currentQuestion.options.forEach(function (option, index) {
        const answerButton = document.createElement("button");
        answerButton.type = "button";
        answerButton.className = "answer-option";
        answerButton.textContent = option;
        answerButton.addEventListener("click", function () {
            checkAnswer(index);
        });
        answerOptions.appendChild(answerButton);
    });
}


// ========================================
// 4. CHECK THE SELECTED ANSWER
// ========================================

function checkAnswer(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];

    const answerButtons =
        answerOptions.querySelectorAll(".answer-option");

    const isCorrect =
        selectedIndex === currentQuestion.correctAnswer;

    // Increase score only when the answer is correct
    if (isCorrect) {
        score++;
    }

    // Lock all answer buttons
    answerButtons.forEach(function (button) {
        button.disabled = true;
    });

    // Highlight the correct answer
    answerButtons[currentQuestion.correctAnswer]
        .classList.add("correct");

    // Highlight the selected answer if it was wrong
    if (!isCorrect) {
        answerButtons[selectedIndex].classList.add("wrong");
    }

    // Display feedback
    feedbackTitle.textContent =
        isCorrect ? "Correct! Well done!" : "Not quite!";

    feedbackText.textContent = currentQuestion.explanation;

    quizFeedback.hidden = false;

    // Update score and progress
    quizScore.textContent = score;

    const progress =
        ((currentQuestionIndex + 1) / questions.length) * 100;

    quizProgressFill.style.width = progress + "%";

    // Allow the learner to continue
    nextQuestionBtn.disabled = false;

    if (currentQuestionIndex === questions.length - 1) {
        nextQuestionBtn.textContent = "View Results";
    }
}


// ========================================
// 5. MOVE TO THE NEXT QUESTION
// ========================================

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showResults();
    }
}


// ========================================
// 6. DISPLAY FINAL RESULTS
// ========================================

function showResults() {
    quizContainer.hidden = true;
    quizResults.hidden = false;

    const percentage = (score / questions.length) * 100;

    let message;

    if (percentage === 100) {
        message = "Outstanding! Perfect score!";
    } else if (percentage >= 60) {
        message = "Good work! You have a solid foundation.";
    } else {
        message = "Keep learning. Every attempt makes you better!";
    }

    finalScore.textContent =
        `You scored ${score} out of ${questions.length} (${percentage}%). ${message}`;
}


// ========================================
// 7. RESTART THE QUIZ
// ========================================

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    quizResults.hidden = true;
    quizContainer.hidden = false;

    quizProgressFill.style.width = "0%";

    showQuestion();
}


// ========================================
// 8. CONNECT BUTTONS AND START THE QUIZ
// ========================================

nextQuestionBtn.addEventListener("click", nextQuestion);
restartQuizBtn.addEventListener("click", restartQuiz);

// Display the first question
showQuestion();
console.log("CyberShield Security Quiz loaded successfully!");


