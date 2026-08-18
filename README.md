# SymDiaThe Web

An educational, responsive website about cardiovascular disorders. It covers hypertension, coronary artery disease, heart attack, heart failure, arrhythmia and stroke, alongside prevention, risk factors, diagnosis, a symptom explorer, quiz, comparison tool and optional AI assistant.

## Run locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal. To enable the AI endpoint, copy `.env.example` to `server/.env`, add an API key, then run:

```bash
npm run server
```

The frontend calls `http://localhost:3001/api/chat`. No key is included in this project.

## Technology

- React and Vite for the interface
- React Router for pages and navigation
- Plain CSS for responsive styling and dark mode
- Structured JavaScript data for educational content
- Optional Node.js + Express backend for secure AI API requests

## Medical disclaimer

SymDiaThe Web is an educational health-information platform. It does not provide medical diagnosis or treatment and should not replace advice from a qualified healthcare professional. Urgent or concerning symptoms require prompt professional/emergency medical care.

## How We Built SymDiaThe — Simple Explanation

**Frontend:** React creates the visible website pages and interactive components.

**Styling:** CSS makes the website attractive, accessible and responsive on phones and desktops.

**Data:** Cardiovascular disorder information is stored in structured data so the website displays it consistently.

**Backend:** Node.js and Express safely communicate with the AI service; the API key remains on the server.

**AI:** The assistant sends a health-education question through the backend and returns a general educational response with safety rules.

**Search:** The disorders page searches the cardiovascular data and shows matching conditions.

**Symptom Explorer:** The user selects symptoms and the website matches them to educational symptom data. It does not diagnose a user.

**Quiz:** The quiz stores questions and answers, checks selections and calculates an educational score.

## 2-Minute Project Explanation

“SymDiaThe Web is a cardiovascular disease awareness platform created to make heart-health information simple and easy to explain. We created it because many people know terms like blood pressure or stroke but may not understand the risk factors, warning signs, or why professional care matters. The website covers six common topics: hypertension, coronary artery disease, heart attack, heart failure, arrhythmia and stroke. Users can explore symptoms, risk factors, diagnosis tests, prevention habits and treatment concepts.

It also includes an AI assistant for general educational questions. The AI runs through our backend, so its key is not exposed in the website. It is designed not to diagnose, prescribe medicines or give doses. Our Symptom Explorer works by comparing selected symptoms with the educational data; it clearly says that it cannot diagnose a condition. We used React, Vite, CSS, and an optional Node.js and Express backend. The project is innovative because it combines clear cardiovascular education with interactive tools while keeping medical safety and simple student-friendly technology at the center.”
