# 🛡️ CyberShield

🔗 **Live demo:** https://code-curious-404.github.io/CyberShield/

**Learn to spot the scam before the scam spots you.** A hands-on cybersecurity learning hub built with HTML, CSS and JavaScript.

CyberShield is a multi-page web app that teaches everyday cybersecurity skills through small interactive tools: check a password, investigate a suspicious email, inspect a risky link, chat with an AI tutor and test your knowledge.

> ⚠️ **Educational project.** The tools use simple, local rules to teach warning signs. They are not a replacement for real security software.

## ✨ Features

| Tool | What it does |
|------|--------------|
| **Dashboard** | Landing page linking to every tool |
| **Password Lab** | Rates a sample password (Weak / Moderate / Strong) by length, character types and common-password checks, then suggests improvements. Runs locally in the browser. |
| **Phishing Lab** | Five simulated emails to investigate. Decide if each is phishing or legitimate, get instant feedback and see your score. |
| **URL Scanner** | Analyses a URL for warning signs (HTTP vs HTTPS, IP address instead of domain, suspicious keywords, long URLs, many subdomains, `@` symbol, punycode) and gives a risk score out of 100. |
| **CyberSensei AI** | A chatbot tutor for cybersecurity questions, built with Botpress. |
| **Security Quiz** | Five multiple-choice questions with an explanation after each answer. |

## 🧰 Tech Used

- **HTML5** for page structure
- **CSS3** for the dark theme, layout and responsive design
- **Vanilla JavaScript** for the DOM, events and the analysis logic
- **Font Awesome** for icons
- **Botpress** for the CyberSensei chatbot

## 📁 Project Structure

```
CyberShield/
├── index.html        # Dashboard
├── password.html     # Password Lab
├── phishing.html     # Phishing Lab
├── scanner.html      # URL Scanner
├── assistant.html    # CyberSensei AI
├── quiz.html         # Security Quiz
├── css/
│   └── style.css
└── js/
    ├── main.js
    ├── password.js
    ├── phishing.js
    ├── scanner.js
    └── quiz.js
```

## 🚀 How to Run

No installation needed.

1. Clone or download this repository:
   ```
   git clone https://github.com/code-curious-404/CyberShield.git
   ```
2. Open the `CyberShield` folder.
3. Double-click `index.html` to open it in your browser.

An internet connection is needed for the icons and the CyberSensei chatbot to load.

## 🔒 Privacy Notes

- The Password Lab and URL Scanner analyse input locally in your browser. Nothing is sent to a server.
- Please use **sample passwords only**, never your real ones.
- Do not visit suspicious links to test them.

## 📚 What I Practised

- Selecting and updating page elements with the DOM
- Handling button clicks and keyboard events
- Validating user input (including parsing URLs with the built-in `URL` object)
- Building a scoring system from simple rules
- Organising a multi-page project with shared CSS and JavaScript
- Using Git and GitHub to version-control and publish a project

## 🗺️ Roadmap

- [ ] Expand the quiz and phishing scenarios
- [ ] Add more URL and password checks
- [ ] Add a live demo link (GitHub Pages)

## 👤 Author

**Abdulhafeez Anka**, cybersecurity student working towards a career in AI security.
GitHub: [@code-curious-404](https://github.com/code-curious-404)
