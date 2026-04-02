# 🧠 Clear the Fog — Product & Engineering Spec

## 1. Overview

Clear the Fog is a minimal, calm web application that allows users to:

1. Take a 20-question emotional wellbeing test
2. View results on a spectrum (Minimal → Severe)
3. Request a 1-on-1 consultation
4. Share the test with a friend

Tone: supportive, non-judgmental, gentle

---

## 2. Tech Stack

* Framework: Next.js (App Router)
* Styling: Tailwind CSS
* Database: PostgreSQL
* ORM: Prisma
* Backend: Next.js Route Handlers (/api)

---

## 3. Routes

/                → Landing page
/test            → Questionnaire (20 steps)
/result          → Result display
/contact         → Contact form
/thank-you       → Confirmation page
/api/contact     → POST endpoint

---

## 4. Landing Page

### UI

* Centered layout
* Calm minimal design
* Soft colors (neutral + muted accent)

### Content

* Title: "Clear the Fog"
* Subtitle: "Taking the first step matters."

### Buttons

1. Primary CTA:

   * Text: "Begin gently"
   * Route: /test

2. Secondary CTA (NEW FEATURE):

   * Text: "Take this for a friend"
   * Behavior:

     * Navigates to /test
     * Shows a small banner at top:
       "You're taking this on behalf of someone you care about."

3. Optional share button:

   * "Share this test"
   * Uses Web Share API or copies link

---

## 5. Test Flow

### Behavior

* One question per screen
* Total: 20 questions
* Progress indicator: "X / 20"
* "Continue" disabled until answer selected

### State

* Store answers in array: number[]
* Values: 0–3

---

## 6. Question Structure

```ts
type Question = {
  id: number;
  text: string;
  options: {
    label: string;
    value: number;
  }[];
};
```

### Options (same for all questions)

* Not at all → 0
* Several days → 1
* More than half the days → 2
* Nearly every day → 3

---

## 7. Scoring Logic

```ts
const totalScore = answers.reduce((sum, val) => sum + val, 0);
```

### Severity Mapping

0–5   → Minimal
6–10  → Mild
11–20 → Moderate
21–60 → Severe

---

## 8. Result Page

### Input

* score (query param or state)
* severity (derived)

### UI Structure

1. Title:
   "Here’s where you stand"

2. Spectrum Bar:

   * Horizontal bar with 4 segments:
     Minimal | Mild | Moderate | Severe
   * Indicator positioned based on score %

3. Dynamic Message:

```ts
const messages = {
  Minimal: "You seem to be doing okay overall, with occasional low moods.",
  Mild: "You may be experiencing some emotional strain.",
  Moderate: "You might be going through a difficult phase consistently.",
  Severe: "You may be experiencing significant emotional distress.",
};
```

4. Encouragement:
   "Taking this step shows awareness and courage."

5. CTA Button:

* Text: "Talk to someone"
* Route: /contact?score=xx&severity=yy

---

## 9. Contact Page

### Fields

* Name (required)
* Email (required)
* Message (optional)

### Hidden Data

* score
* severity

### Submit

POST → /api/contact

---

## 10. Thank You Page

Message:

"Thank you for reaching out.
Someone from Clear the Fog will connect with you soon."

---

## 11. Backend API

### Endpoint

POST /api/contact

### Request Body

```json
{
  "name": "string",
  "email": "string",
  "message": "string",
  "score": number,
  "severity": "Minimal | Mild | Moderate | Severe"
}
```

### Validation

* Name: required, min length 2
* Email: valid format
* Score: 0–60
* Severity: enum

### Response

```json
{ "success": true }
```

---

## 12. Database Schema (PostgreSQL + Prisma)

```prisma
model Contact {
  id        String   @id @default(uuid())
  name      String
  email     String
  message   String?
  score     Int
  severity  String
  createdAt DateTime @default(now())
}
```

---

## 13. UI Design Guidelines

* Background: bg-neutral-50
* Text: text-neutral-700
* Accent: soft blue or green
* Rounded corners: rounded-2xl
* Shadow: shadow-sm
* Layout: max-w-xl mx-auto
* Spacing: generous padding

---

## 14. Accessibility

* Buttons ≥ 44px height
* Keyboard accessible
* Proper labels for inputs
* Good color contrast

---

## 15. Disclaimer (MANDATORY)

Show on landing + result pages:

"This is not a medical diagnosis. This tool is for self-reflection only. If you are in distress, please seek professional help."

---

## 16. State Management

* Use React state
* Optional: persist answers in localStorage

---

## 17. Optional Enhancements

* Smooth transitions between questions
* Fade/slide animations
* Save progress
* Share result

---

## 18. Out of Scope

* Authentication
* Payments
* Real therapist scheduling
