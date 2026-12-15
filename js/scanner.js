// =========================================
// 1. URL SCANNER - DOM ELEMENTS
// =========================================

const urlInput = document.getElementById("urlInput");
const scanBtn = document.getElementById("scanBtn");
const scanResults = document.getElementById("scanResults");
const riskBadge = document.getElementById("riskBadge");
const riskScore = document.getElementById("riskScore");

const riskFill = document.getElementById("riskFill");
const riskDescription = document.getElementById("riskDescription");
const scannedUrl = document.getElementById("scannedUrl");
const findingsList = document.getElementById("findingsList");
const recommendationText = document.getElementById("recommendationText");

// =========================================
// 2. ANALYSE URL FUNCTION
// =========================================

function analyseURL() {
    const input = urlInput.value.trim();

    // Check for empty input
    if (input === "") {
        alert("Please enter a URL to analyse.");
        return;
    }

    // Add HTTPS if the user didn't enter a protocol
    const preparedURL = /^https?:\/\//i.test(input)
        ? input
        : "https://" + input;

    let url;

    // Validate URL format
    try {
        url = new URL(preparedURL);
    } catch (error) {
        alert("Invalid URL. Please enter a valid web address.");
        return;
    }

    // Accept only HTTP and HTTPS
    if (url.protocol !== "http:" && url.protocol !== "https:") {
        alert("Only HTTP and HTTPS URLs are supported.");
        return;
    }

    // =========================================
    // 3. SECURITY CHECKS
    // =========================================

    let score = 0;
    let findings = [];

    const hostname = url.hostname;
    const fullURL = url.href.toLowerCase();

    // CHECK 1: HTTP OR HTTPS
    if (url.protocol === "http:") {
        score += 15;
        findings.push(
            "The URL uses HTTP instead of HTTPS. Its connection is not encrypted."
        );
    } else {
        findings.push(
            "The URL uses HTTPS. This encrypts the connection but does not prove the website is trustworthy."
        );
    }

    // CHECK 2: IP ADDRESS
    const ipPattern =
        /^(?:\d{1,3}\.){3}\d{1,3}$/;
    if (ipPattern.test(hostname)) {
        score += 25;
        findings.push(
            "The URL uses an IP address instead of a domain name."
        );
    }

    // CHECK 3: SUSPICIOUS KEYWORDS
    const suspiciousWords = [
        "login",
        "verify",
        "account",
        "update",
        "secure",
        "password",
        "confirm",
        "banking"
    ];

    const detectedWords = suspiciousWords.filter(function (word) {
        return fullURL.includes(word);
    });

    if (detectedWords.length > 0) {
        score += Math.min(detectedWords.length * 10, 25);
        findings.push(
            "Potentially suspicious keywords detected: " +
            detectedWords.join(", ") + "."
        );
    }

    // CHECK 4: URL LENGTH
    if (url.href.length > 100) {
        score += url.href.length > 200 ? 20 : 10;

        findings.push(
            "The URL is unusually long. Long URLs can sometimes hide misleading information."
        );
    }

    // CHECK 5: EXCESSIVE SUBDOMAINS
    const domainParts = hostname.split(".");
    if (domainParts.length > 3) {
        score += 15;
        findings.push(
            "The domain contains multiple subdomains. Examine its structure carefully."
        );
    }

    // CHECK 6: MISLEADING CHARACTERS
    if (input.includes("@")) {
        score += 20;
        findings.push(
            "The URL contains an @ symbol, which can be used to disguise the actual destination."
        );
    }

    if (hostname.startsWith("xn--") ||
        hostname.includes(".xn--")) {
        score += 20;
        findings.push(
            "The domain contains punycode, which can sometimes be used for lookalike domain attacks."
        );
    }

    // =========================================
    // 4. CALCULATE FINAL RISK
    // =========================================
    score = Math.min(score, 100);
    let riskLevel;
    let description;
    let recommendation;

    if (score >= 60) {
        riskLevel = "HIGH RISK";
        description = "Multiple suspicious characteristics were detected. Avoid interacting with this URL until it has been independently verified.";
        recommendation = "Do not enter passwords or personal information. Verify the domain through an independently trusted source.";

    } else if (score >= 30) {
        riskLevel = "MEDIUM RISK";
        description = "Some suspicious characteristics were detected. Further investigation is recommended.";
        recommendation = "Check the domain carefully and confirm that the link comes from a trusted source before interacting with it.";

    } else {
        riskLevel = "LOW RISK";
        description = "Few suspicious characteristics were detected. However, this does not guarantee that the URL is safe.";
        recommendation = "Continue to exercise caution. Check the website's identity and reputation before sharing sensitive information.";

    }

    // =========================================
    // 5. DISPLAY ANALYSIS RESULTS
    // =========================================
    scanResults.hidden = false;
    riskScore.textContent = score;
    riskBadge.textContent = riskLevel;
    riskDescription.textContent = description;
    scannedUrl.textContent = url.href;
    recommendationText.textContent = recommendation;

    // Update risk progress bar
    riskFill.style.width = score + "%";

    // Apply risk badge styling
    riskBadge.className = "risk-badge";
    if (score >= 60) {
        riskBadge.classList.add("risk-high");
    } else if (score >= 30) {
        riskBadge.classList.add("risk-medium");
    } else {
        riskBadge.classList.add("risk-low");
    }

    // Display security findings
    findingsList.replaceChildren();
    if (findings.length === 0) {
        findings.push(
            "No warning signs were detected by the current checks."
        );
    }
    findings.forEach(function (finding) {
        const item = document.createElement("li");
        item.textContent = finding;
        findingsList.appendChild(item);
    });
}

// =========================================
// 6. CONNECT SCAN BUTTON
// =========================================

scanBtn.addEventListener("click", analyseURL);

// Allow Enter key to start analysis
urlInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        analyseURL();
    }
});

console.log("CyberShield URL Scanner loaded successfully!");
