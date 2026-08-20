# SymDiaThe — Cardiovascular Health Awareness Platform
## Academic Project Presentation Document

---

### **Project Information**
- **Project Title:** SymDiaThe — Web-Based Cardiovascular Health Awareness & Educational Platform
- **Domain:** Healthcare Informatics / Web Engineering / Cardiovascular Awareness
- **Platform Stack:** React 18, Vite 6, Express.js (Node.js), React Router 6, Vanilla CSS3

### **Project Team & Contributor Credits**
1. **Vinit Rajak** — *Lead Developer*
2. **Ranjan Kumar** — *Project Contributor*
3. **Anish Kushwaha** — *Project Contributor*

---

## 1. Executive Summary

**SymDiaThe** is an interactive, web-based cardiovascular health education platform designed to bridge the public knowledge gap surrounding cardiovascular diseases (CVDs). By combining structured clinical disease data, an interactive multi-symptom explorer, an AI assistant with medical safety guardrails, self-assessment quizzes, and dark mode accessibility, SymDiaThe provides an intuitive, reliable, and presentation-ready health awareness experience.

---

## 2. Problem Statement & Motivation

- **Global Health Impact:** Cardiovascular diseases remain the leading cause of mortality globally, accounting for an estimated 17.9 million deaths annually.
- **Information Deficit:** Public understanding of early warning signs (such as atypical chest discomfort, arrhythmias, or transient neurological deficits) is often delayed.
- **Complex or Unverified Online Content:** Existing web resources tend to be either overly technical for non-medical users or present unverified, alarming diagnostic claims.
- **Need for Safe Education:** A clear need exists for an educational tool that explains conditions, symptoms, and prevention without attempting automated medical diagnosis.

---

## 3. Project Objectives

1. **Educate & Raise Awareness:** Deliver structured, easy-to-understand information on major cardiovascular conditions (Hypertension, CAD, Heart Attack, Heart Failure, Arrhythmia, Stroke).
2. **Interactive Symptom Exploration:** Allow users to select multiple symptoms and view associated conditions without making diagnostic claims.
3. **Guardrailed AI Interaction:** Provide a natural language assistant that answers health questions while appending strict medical disclaimers and refusing dosage/diagnostic queries.
4. **Knowledge Evaluation:** Offer a 10-question evaluation quiz with percentage scoring, tiered feedback, and detailed answer breakdowns.
5. **Accessibility & Dark Mode:** Ensure WCAG-compliant keyboard focus, screen-reader compatibility, and a dark/light theme switch.

---

## 4. Core Features & System Modules

### Module 1: Comprehensive Disease Information Hub
- Detailed profiles for 6 major conditions: **Hypertension**, **Coronary Artery Disease**, **Heart Attack**, **Heart Failure**, **Arrhythmia**, and **Stroke**.
- Standardized 10-part clinical structure:
  1. Overview & What is it?
  2. Common Symptoms
  3. Key Risk Factors
  4. Underlying Causes
  5. Diagnosis & Diagnostic Testing
  6. Treatment Approaches
  7. Prevention Strategies
  8. Management & Lifestyle Guidelines
  9. **Emergency Warning Signs ("When to Seek Help")**
  10. Medical Disclaimer

### Module 2: Interactive Symptom Explorer
- **Multi-Select Input:** Dynamic checkbox/chip selection from unique symptoms.
- **Real-Time Counter & Reset:** Displays selected symptom count and a one-click `Clear All` button.
- **Educational Association Algorithm:** Maps user selections against condition databases, rendering match counts, match percentages, and contextual notes.
- **Safety Compliance:** Uses non-diagnostic wording (*"These symptoms may be associated with..."*) and prominent warning banners.

### Module 3: AI Health Assistant
- **Quick Question Chips:** Clickable prompt shortcuts (*"What is hypertension?"*, *"What are heart attack warning signs?"*, etc.).
- **Interactive Chat Interface:** Features auto-scrolling (`useRef`), animated loading state ("Thinking..."), message history clearance, and distinct user/AI message bubbles.
- **Backend Proxy Integration:** Communicates via a server-side route (`/api/chat`) to protect API keys and apply system-level medical guardrails.

### Module 4: 10-Question Knowledge Evaluation Quiz
- **Progress Tracking:** Real-time progress bar (`Question X of 10`) with percentage calculation.
- **Tiered Feedback Summary:**
  - **9–10 (90–100%):** *Excellent! You have a strong understanding of cardiovascular health.*
  - **7–8 (70–80%):** *Good job! You have a good understanding, with a few areas to review.*
  - **5–6 (50–60%):** *Good start! Review the learning sections and try again.*
  - **Below 5 (<50%):** *Keep learning! Review the topics and take the quiz again.*
- **Question Review Breakdown:** Displays correct vs incorrect answers for each question with detailed educational explanations.

### Module 5: Dark Mode & Accessible Design System
- **Custom Theme Engine:** Uses CSS custom variables (`[data-theme="dark"]`) providing deep slate background (`#0e2026`), high-contrast text (`#e8f3f2`), and teal accents (`#42d7be`).
- **Flash-Free Persistence:** Themes are saved in `localStorage` and initialized via head script before DOM paint.
- **Keyboard & Screen Reader Accessibility:** `:focus-visible` outlines, `aria-live`, `aria-label`, and `16px` navigation links.

### Module 6: Project & Team Overview Page
- Dedicated `/about` page highlighting project objectives, technology stack, AI safety guardrails, future scope, and team profile cards with photos for **Vinit Rajak**, **Ranjan Kumar**, and **Anish Kushwaha**.

---

## 5. Technology Stack & Architecture

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 | Component-based UI library |
| **Build Tool & Bundler** | Vite 6 | Lightning-fast development and optimized production bundler |
| **Routing** | React Router DOM 6 | Client-side routing (`/`, `/symptom-explorer`, `/quiz`, `/ai`, `/about`, `/disorders/:id`) |
| **Styling & Design** | Vanilla CSS3 | Custom CSS design system with CSS tokens, dark mode variables, and responsive grid |
| **Backend Server** | Express.js (Node.js) | Lightweight REST server (`server/server.js`) on port 3001 handling `/api/chat` |
| **Environment & Secrets** | `dotenv` | Server-side environment configuration preventing API key exposure |

---

## 6. Medical Safety & Guardrail Architecture

```
[ User Input / Chat ] ──> [ Express Backend Proxy (/api/chat) ]
                                   │
                                   ├── Check 1: Input Length & Empty Check
                                   ├── Check 2: Diagnostic Intent Regex Filter
                                   │   ("do i have", "diagnose", "dosage", etc.)
                                   │   └── Triggers Safety Fallback Reply
                                   │
                                   └── Check 3: System Prompt Guardrail
                                       └── Append Mandatory Medical Disclaimer
```

- **Disclaimer:** *"SymDiaThe provides educational health information and does not replace professional medical advice, diagnosis, or treatment."*

---

## 7. Future Scope & Project Roadmap

1. **Multilingual Support:** Translation into Spanish, French, and Hindi for global accessibility.
2. **3D Anatomical Heart Viewer:** Interactive WebGL/Three.js 3D heart model depicting blood flow and blockage points.
3. **Emergency Hospital Finder:** Integration with geolocation APIs to help users locate nearby emergency rooms during crisis warning signs.
4. **Expanded Condition Database:** Inclusion of congenital heart defects, valvular diseases, and peripheral artery disease (PAD).

---

### **Conclusion**
SymDiaThe successfully demonstrates how modern web technologies (React, Vite, Express, CSS3) can be synthesized with clinical awareness standards to produce a safe, accessible, and highly educational cardiovascular health platform suitable for academic and public presentation.
