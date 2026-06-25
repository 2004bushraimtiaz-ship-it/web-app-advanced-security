# 🔍 Web Application Advanced Security
### Penetration Testing & Security Logging — Cybersecurity Internship | Week 3

![Security](https://img.shields.io/badge/Security-Advanced-darkred)
![Tools](https://img.shields.io/badge/Tools-Nmap%20%7C%20Winston.js-blue)
![Status](https://img.shields.io/badge/Status-Completed-green)

---

## 📋 Overview

This repository contains Week 3 of the Cybersecurity Internship Assessment covering:
- **Basic Penetration Testing** using Nmap/Zenmap
- **Security Logging** using Winston.js
- **Security Best Practices Checklist**
- **Final 3-Week Summary Report**

---

## 🛠️ Tools Used

| Tool | Purpose |
|---|---|
| **Nmap / Zenmap** | Network scanning & port discovery |
| **Winston.js** | Application security logging |
| **Manual Testing** | Verify logging across all routes |

---

## 📁 Repository Structure

```
web-app-advanced-security/
├── README.md
├── app.js                   # Updated secure app with Winston logging
├── security.log             # Generated log file (sample)
├── reports/
│   └── Week3_Final_Report.docx
└── screenshots/
    ├── nmap-full-scan.png
    ├── nmap-app-ports.png
    ├── winston-terminal.png
    └── security-log-file.png
```

---

## 🔍 Part 1 — Penetration Testing (Nmap)

### Full Localhost Scan
```bash
nmap -sV -T4 -A -v localhost
```

**Findings:**

| Port | Service | Risk Note |
|---|---|---|
| 135/tcp | Microsoft RPC | Normal Windows service |
| 445/tcp | SMB (Microsoft-DS) | SMB signing not required — potential risk |
| 902/tcp | VMware Auth | VNC/SOAP exposed |
| 912/tcp | VMware Auth | VNC/SOAP exposed |
| 16992/tcp | Intel AMT HTTP | Management interface exposed |

### App Port Scan
```bash
nmap -sV -p 3000,3001 localhost
```
Both ports returned **closed** — apps not running = reduced attack surface ✅

---

## 📝 Part 2 — Security Logging (Winston.js)

### Install
```bash
npm install winston
```

### Logger Setup
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
    })
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'security.log' })
  ]
});
```

### Events Logged

| Event | Level |
|---|---|
| App startup | INFO |
| User registered | INFO |
| Successful login | INFO |
| Failed login | WARN |
| Invalid input attempt | WARN |
| Unauthorized /profile access | WARN |
| Invalid/expired token | WARN |

---

## ✅ Part 3 — Security Checklist

| # | Best Practice | Status |
|---|---|---|
| 1 | Validate all inputs | ✅ Done |
| 2 | Sanitize inputs (XSS/Injection prevention) | ✅ Done |
| 3 | Use parameterized queries | ✅ Done |
| 4 | Hash & salt passwords (bcrypt) | ✅ Done |
| 5 | Use HTTPS for data transmission | ⚠️ Recommended |
| 6 | Token-based auth with expiry (JWT) | ✅ Done |
| 7 | Set HTTP security headers (helmet.js) | ✅ Done |
| 8 | Restrict CORS to trusted origins | ✅ Done |
| 9 | Log all security events with timestamps | ✅ Done |
| 10 | Log failed logins & unauthorized access | ✅ Done |
| 11 | Perform regular Nmap scans | ✅ Done |
| 12 | Disable unused ports/services | ⚠️ Recommended |
| 13 | Never expose sensitive data in responses | ✅ Done |
| 14 | Use environment variables for secrets | ⚠️ Recommended |

---

## 📊 3-Week Summary

| Week | Focus | Outcome |
|---|---|---|
| Week 1 | Security Assessment (OWASP Juice Shop) | 6 vulnerabilities found |
| Week 2 | Security Hardening (Express.js app) | All 6 vulnerabilities fixed |
| Week 3 | Advanced Security & Final Reporting | Nmap + Logging + Checklist |

---

## ⚠️ Disclaimer

All testing was performed on a **local machine** for **educational purposes** only as part of a Cybersecurity Internship training task.

---

## 👩‍💻 Author

**Bushra** — Cybersecurity Intern  
Week 3 — Advanced Security & Final Reporting  
June 2026
