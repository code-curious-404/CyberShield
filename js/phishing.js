// ========================================
// CYBERSHIELD - PHISHING LAB
// ========================================

// 1. INVESTIGATION DATABASE
const scenarios = [
    {
        sender: "security@paypa1-support.example",
        subject: "URGENT: Your account will be suspended!",
        body: [
            "Dear Customer,",
            "We detected unusual activity on your account.",
            "Your account will be suspended within 24 hours unless you verify your details immediately.",
            "Click the link below to restore access.",
            "Thank you, Security Team"
        ],

        link: "https://paypa1-verify.example/login",
        verdict: "phishing",
        explanation:
            "This is phishing. Notice the misleading sender domain: 'paypa1' uses the number 1 instead of the letter l. The message also creates urgency and pressures the recipient to verify account details."
    },

    {
        sender: "hr@brightpath-payroll.example",
        subject: "Important: Review your salary statement",

        body: [
            "Hello Employee,",
            "Your updated salary statement is ready.",
            "Download the attached document and enable editing to view your payment details.",
            "Failure to do so may delay your next payment.",
            "Regards, Human Resources"
        ],

        link: "No link provided — attachment mentioned",
        verdict: "phishing",
        explanation:
            "This is a suspicious message. It pressures the recipient with a payment threat and asks them to enable editing in an attachment. Unexpected attachments and requests to enable macros or editing can be dangerous."
    },

    {
        sender: "rewards@lucky-draw.example",
        subject: "Congratulations! You have won a free smartphone!",
        
        body: [
            "Congratulations!",
            "Your email has been selected as our lucky winner.",
            "Claim your smartphone prize now by paying a small processing fee.",
            "You must claim your reward within 2 hours."
        ],

        link: "https://claim-prize.lucky-draw.example",
        verdict: "phishing",
        explanation:
            "This is phishing. Unexpected prizes, requests for processing fees and artificial deadlines are common social-engineering warning signs."
    },

    {
        sender: "updates@northstar-learning.example",
        subject: "Your course registration confirmation",
        body: [
            "Hello Student,",
            "Your course registration has been successfully recorded.",
            "You can review your registered courses through the learning portal.",
            "There is no urgent action required.",
            "Regards, Northstar Learning Support"
        ],

        link: "https://portal.northstar-learning.example/courses",
        verdict: "legitimate",
        explanation:
            "This is legitimate within this training scenario. The sender and portal match the organisation's previously verified contact details. The message contains no urgent threat or request for sensitive information. Always verify the domain independently in real situations."
    },

    {
        sender: "library@campus-library.example",
        subject: "Library operating hours update",
        body: [
            "Dear Student,",
            "Please be informed that the library will close at 5 PM on Friday.",
            "Normal operating hours will resume on Monday.",
            "No account action is required.",
            "Regards, Library Services"
        ],

        link: "No link provided",
        verdict: "legitimate",
        explanation:
            "This is legitimate within this training scenario. It is an ordinary informational announcement with no request for passwords, payment or urgent account verification. In practice, still verify unexpected messages through a trusted contact channel."
    },
        {
        sender: "helpdesk@university-it-support.example",
        subject: "Your email storage is 98% full",
        body: [
            "Dear User,",
            "Your mailbox is almost full and will stop receiving messages today.",
            "Sign in with your student ID and password to increase your storage."
        ],
        link: "http://mail-storage-upgrade.example/signin",
        verdict: "phishing",
        redFlags: [
            "Generic greeting ('Dear User')",
            "Artificial urgency ('stop receiving messages today')",
            "Asks for your password directly",
            "Link uses http:// not https://",
            "Link domain doesn't match the sender's domain"
        ],
        explanation:
            "This is phishing. Real IT departments never ask you to send your password through a link."
    },
    {
        sender: "notices@campus-access.example",
        subject: "Action Required: Scan this QR code to retain campus access",
        body: [
            "Dear Student,",
            "Our campus access system is being updated.",
            "Scan the QR code attached to this message to prevent your student access card from being deactivated.",
            "You must complete this process within 3 hours.",
            "Regards, Campus Access Support"
        ],
        link: "QR code displayed in the message — no direct URL provided",
        verdict: "phishing",
        explanation:
            "This is phishing. The message uses a threat of losing campus access, creates an artificial deadline and pushes the recipient to scan an unverified QR code. QR codes can hide dangerous destinations, so verify through the official campus channel."
    },

    {
        sender: "documents@cloud-share-alert.example",
        subject: "A document has been shared with you",
        body: [
            "Hello,",
            "A colleague has shared an important document with you.",
            "Open the link below and sign in with your email password to view it.",
            "If you do not access the document today, the invitation will expire.",
            "Cloud Document Services"
        ],
        link: "https://cloud-document-access.example/view",
        verdict: "phishing",
        explanation:
            "This is phishing. The message asks for an email password through an unverified sharing link and uses an expiration deadline to pressure the recipient. Verify document invitations through your organisation's trusted cloud platform."
    },

    {
        sender: "registrar@northstar-learning.example",
        subject: "Notice: Scheduled student portal maintenance",
        body: [
            "Dear Students,",
            "The student portal will undergo scheduled maintenance on Saturday.",
            "During this period, some portal services may be temporarily unavailable.",
            "You do not need to submit your password or personal information.",
            "Normal services will resume after maintenance.",
            "Regards, Office of the Registrar"
        ],
        link: "No link provided",
        verdict: "legitimate",
        explanation:
            "This is legitimate within this training scenario. It provides an ordinary maintenance announcement without requesting sensitive information, payment or urgent account verification. Always confirm important announcements through official university channels."
    },

    {
        sender: "it-notices@northstar-learning.example",
        subject: "Security reminder: Never share your verification codes",
        body: [
            "Hello Student,",
            "Remember that your one-time verification codes are private.",
            "University IT staff will never ask you to disclose an OTP or approve an unexpected sign-in request.",
            "If you receive an unfamiliar login notification, deny it and contact the IT support desk through the official portal.",
            "Regards, Information Technology Services"
        ],
        link: "No link provided",
        verdict: "legitimate",
        explanation:
            "This is legitimate within this training scenario. It provides useful security guidance and does not request passwords, OTPs or other sensitive information. The advice also helps users recognise MFA fatigue and verification-code scams."
    }
];

// 2. TRACK INVESTIGATION PROGRESS
let currentIndex = 0;
let answerRecords = Array(scenarios.length).fill(null);
let score = 0;


// 3. SELECT HTML ELEMENTS
const scenarioList = document.getElementById("scenarioList");
const currentProgress = document.getElementById("currentProgress");
const scoreDisplay = document.getElementById("scoreDisplay");
const emailSender = document.getElementById("emailSender");

const emailSubject = document.getElementById("emailSubject");
const emailBody = document.getElementById("emailBody");
const emailLink = document.getElementById("emailLink");
const phishingBtn = document.getElementById("phishingBtn");

const legitimateBtn = document.getElementById("legitimateBtn");
const feedbackBox = document.getElementById("feedbackBox");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackText = document.getElementById("feedbackText");

const nextScenarioBtn = document.getElementById("nextScenarioBtn");

// 4. GENERATE INBOX ITEMS
function generateInbox() {
    scenarioList.replaceChildren();
    scenarios.forEach(function (scenario, index) {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "scenario-item";
        const title = document.createElement("h4");
        title.textContent = scenario.subject;
        const sender = document.createElement("p");
        sender.textContent = scenario.sender;
        const status = document.createElement("span");
        status.className = "scenario-status";
        status.textContent = answerRecords[index]
            ? "✓ Investigated"
            : "● Awaiting investigation";
        item.appendChild(title);
        item.appendChild(sender);
        item.appendChild(status);

        item.addEventListener("click", function () {
            showScenario(index);
        });
        scenarioList.appendChild(item);
    });
    updateInboxSelection();
}

// Highlight the currently selected email
function updateInboxSelection() {
    const items = scenarioList.querySelectorAll(".scenario-item");
    items.forEach(function (item, index) {
        item.classList.toggle("active", index === currentIndex);
    });
}


// 5. DISPLAY SELECTED EMAIL

function showScenario(index) {

    currentIndex = index;

    const scenario = scenarios[currentIndex];

    // Display sender and subject

    emailSender.textContent = scenario.sender;

    emailSubject.textContent = scenario.subject;


    // Display email paragraphs

    emailBody.replaceChildren();

    scenario.body.forEach(function (paragraph) {

        const paragraphElement = document.createElement("p");

        paragraphElement.textContent = paragraph;

        emailBody.appendChild(paragraphElement);

    });


    // Display the link

    emailLink.textContent = scenario.link;

    // Check whether this email was already investigated
    const previousAnswer = answerRecords[currentIndex];
    if (previousAnswer !== null) {

        phishingBtn.disabled = true;
        legitimateBtn.disabled = true;

        feedbackTitle.textContent = previousAnswer.correct
            ? "Correct assessment!"
            : "Not quite — review the clues";

        feedbackText.textContent =
            "Your answer: " + previousAnswer.verdict.toUpperCase() +
            ". Correct answer: " + scenario.verdict.toUpperCase() +
            ". " + scenario.explanation;
        nextScenarioBtn.disabled = false;

    } else {

        phishingBtn.disabled = false;
        legitimateBtn.disabled = false;
        feedbackTitle.textContent = "Awaiting your investigation";
        feedbackText.textContent =
            "Examine the sender, subject, message and link before making your decision.";
        nextScenarioBtn.disabled = true;
    
    }
    updateStats();
    updateInboxSelection();
    updateNextButton();
}

// 6. CHECK USER'S VERDICT
function checkVerdict(userVerdict) {

    // Prevent answering the same email twice
    if (answerRecords[currentIndex] !== null) {
        return;
    }

    const scenario = scenarios[currentIndex];
    const isCorrect = userVerdict === scenario.verdict;

    // Save the user's answer
    answerRecords[currentIndex] = {
        verdict: userVerdict,
        correct: isCorrect
    };

    // Award a point for a correct answer
    if (isCorrect) {
        score++;
    }

    // Disable both verdict buttons
    phishingBtn.disabled = true;
    legitimateBtn.disabled = true;

    // Display feedback
    feedbackTitle.textContent = isCorrect
        ? "Correct assessment! ✓"
        : "Incorrect assessment — keep learning!";

    feedbackText.textContent =
        "Your answer: " + userVerdict.toUpperCase() +
        ". Correct answer: " + scenario.verdict.toUpperCase() +
        ". " + scenario.explanation;

    // Refresh inbox and statistics
    updateStats();
    generateInbox();
    nextScenarioBtn.disabled = false;
    updateNextButton();
}

// Connect verdict buttons
phishingBtn.addEventListener("click", function () {
    checkVerdict("phishing");

});

legitimateBtn.addEventListener("click", function () {
    checkVerdict("legitimate");
});

// 7. UPDATE SCORE AND PROGRESS
function updateStats() {
    const completedCount = answerRecords.filter(function (record) {
        return record !== null;
    }).length;
    currentProgress.textContent =
        completedCount + " / " + scenarios.length;

    scoreDisplay.textContent = score;
}

// 8. UPDATE NEXT BUTTON
function updateNextButton() {
    const completedCount = answerRecords.filter(function (record) {
        return record !== null;
    }).length;
    if (completedCount === scenarios.length) {
        nextScenarioBtn.textContent = "View Final Results →";
    } else {
        nextScenarioBtn.textContent = "Next Investigation →";
    }
}

// 9. MOVE TO NEXT UNANSWERED EMAIL
function nextScenario() {
    const completedCount = answerRecords.filter(function (record) {
        return record !== null;
    }).length;

    if (completedCount === scenarios.length) {
        showFinalResults();
        return;
    }

    // Find the next unanswered email
    for (let i = 1; i <= scenarios.length; i++) {
        const nextIndex = (currentIndex + i) % scenarios.length;
        if (answerRecords[nextIndex] === null) {
            showScenario(nextIndex);
            return;
        }
    }
}

// 10. FINAL RESULTS

// 10. FINAL RESULTS
let showingFinalResults = false;

function showFinalResults() {
    showingFinalResults = true;

    const percentage = (score / scenarios.length) * 100;

    feedbackTitle.textContent = "Investigation Complete!";

    feedbackText.textContent =
        "You scored " + score + " out of " + scenarios.length +
        " (" + percentage + "%). " +
        (percentage === 100
            ? "Excellent work! You identified every message correctly."
            : percentage >= 60
                ? "Good effort! Review the explanations to improve your detection skills."
                : "Keep practising! Review the warning signs in each investigation.");

    phishingBtn.disabled = true;
    legitimateBtn.disabled = true;
    nextScenarioBtn.disabled = false;
    nextScenarioBtn.textContent = "Restart Investigations →";

    scoreDisplay.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// 11. RESTART THE LAB
function restartInvestigations() {
    currentIndex = 0;
    score = 0;
    answerRecords.fill(null);
    showingFinalResults = false;
    generateInbox();
    showScenario(0);
}

// 12. START OR RESTART
nextScenarioBtn.addEventListener("click", function () {
    if (showingFinalResults) {
        restartInvestigations();
    } else {
        nextScenario();
    }
});

// 13. INITIALISE PHISHING LAB
generateInbox();
showScenario(0);
console.log("CyberShield Phishing Lab loaded successfully!");

