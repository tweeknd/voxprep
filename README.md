# 📚 VoxPrep — AI-Powered Interview Practice Platform

> **Transform Your Interview Skills with Real-Time AI Feedback**

VoxPrep is a sophisticated AI-powered interview preparation platform that simulates realistic technical and behavioral interviews with lifelike voice interaction, comprehensive analytics, and integrity monitoring. Practice with personalized questions tailored to your role and tech stack, receive detailed feedback on 5 key competencies, and track your improvement over time.

---

## 🎯 Project Vision

Interview preparation has traditionally been limited to reading articles, watching videos, or cramming with flashcards. VoxPrep changes this by leveraging cutting-edge AI to create an **immersive, personalized, and adaptive interview experience** that closely mirrors real-world interviews—complete with:

- 🎤 **Voice-first interaction** — Practice speaking naturally
- 🤖 **Intelligent AI interviewer** — Powered by Google Gemini 2.0 Flash
- 📊 **Data-driven feedback** — Understand exactly what to improve
- 🎓 **Role & skill customization** — Questions tailored to your target job
- 👁️ **Academic integrity** — Built-in proctoring to ensure quality practice

---

## ✨ Core Features

### 1. **Personalized Question Generation**
- **Intelligent question synthesis** — The AI generates custom interview questions based on your:
  - Target job role (e.g., Frontend Engineer, Product Manager, DevOps Engineer)
  - Experience level (Junior, Mid, Senior)
  - Interview type (Technical, Behavioral, or Mixed)
  - Tech stack focus (React, Node.js, AWS, etc.)
  - Desired question count
- **Key point extraction** — Each question includes mandatory concepts that must be covered in a complete answer
- **Difficulty calibration** — Questions scale from easy warm-ups to challenging deep-dives
- **Variety guarantee** — No two sessions generate the same questions; each practice session is unique

### 2. **Real-Time AI Interview Session**
- **Voice-based interaction** — Speak naturally using your microphone; no typing required
- **Live transcription** — Speech Recognition API converts your spoken answers to text in real-time
- **Context-aware AI responses** — Gemini 2.0 Flash generates follow-up questions or acknowledgments that feel like a real interviewer
- **Backchannel phrases** — The AI uses natural conversational cues ("I see...", "Go on...") to keep the interview flowing
- **Session recording** — Your complete transcript is captured for analysis and feedback
- **Waveform visualization** — Real-time audio waveform display shows when you're speaking vs. listening
- **Error recovery** — Gracefully handles speech recognition failures and restarts listening

### 3. **Comprehensive Interview Evaluation**
- **Dual-metric scoring** — Each answer is evaluated on two dimensions:
  - **Correctness Score (80% weight)** — Technical accuracy, completeness, framework alignment
  - **Delivery Score (20% weight)** — Communication clarity, confidence, professionalism
- **5-Category Performance Breakdown:**
  - 🎯 **Technical Accuracy** — Correctness of technical concepts and approaches
  - 💬 **Communication** — Clarity and articulation of ideas
  - 🧠 **Problem-Solving** — Approach to complex challenges
  - 🎤 **Delivery** — Confidence, pace, and professionalism
  - 📊 **Completeness** — Depth and coverage of key points
- **Per-question analysis** — Detailed feedback on each answer with:
  - Score breakdown (correctness vs. delivery)
  - Key points you covered vs. missed
  - Ideal answer reference
  - Specific improvement suggestions
- **Category bar charts** — Visual performance summary across all five categories
- **Score trends** — Track improvements across multiple practice sessions

### 4. **Academic Integrity Monitoring**
- **Webcam proctoring** — Ensures test-taker is present and focused
- **Real-time violation detection:**
  - No face detected (candidate left)
  - Multiple faces detected (unauthorized assistance)
  - Tab switching (checking external resources)
  - Window blur (focus lost)
  - Face turned away (looking away from screen)
- **Violation logging** — Complete record of all integrity incidents with timestamps
- **Non-intrusive** — Violations are logged without stopping the session; users retain full control

### 5. **Interview History & Progress Tracking**
- **Session history dashboard** — View all past interview sessions with:
  - Date and time
  - Role and difficulty level
  - Overall score
  - Time spent
- **Performance analytics** — Visualize improvement trends over time
- **Session review** — Revisit past feedback, transcripts, and scores
- **Export capabilities** — Generate reports for personal records

---

## 🏗️ Architecture Overview

### High-Level System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    User Browser                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │  React Components (Client-Side)                  │   │
│  │  - Login/Signup (Auth)                           │   │
│  │  - Interview Setup Wizard                        │   │
│  │  - Session Player (Voice + Waveform)             │   │
│  │  - ProctorMonitor (Face Detection)               │   │
│  │  - Feedback & Analytics Dashboard                │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Client-Side Storage (localStorage)              │   │
│  │  - Users & hashed passwords                      │   │
│  │  - Session tokens                                │   │
│  │  - Interview history & transcripts               │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Web APIs                                        │   │
│  │  - Web Speech API (Speech Recognition)           │   │
│  │  - SpeechSynthesis API (AI Voice)                │   │
│  │  - Face Detection API                            │   │
│  └──────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTP/HTTPS
                           ▼
┌─────────────────────────────────────────────────────────┐
│              Next.js Backend (Serverless)               │
│  ┌──────────────────────────────────────────────────┐   │
│  │  API Route 1: /api/generate-questions            │   │
│  │  - Receives: role, level, type, tech stack      │   │
│  │  - Returns: 5+ interview questions               │   │
│  │  - Timeout: 30 seconds (Vercel limit)            │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │  API Route 2: /api/evaluate-transcript           │   │
│  │  - Receives: questions + full transcript         │   │
│  │  - Returns: scores & detailed feedback           │   │
│  │  - Timeout: 60 seconds (large payload)           │   │
│  └──────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTPS (Server-side only)
                           ▼
┌─────────────────────────────────────────────────────────┐
│          Google Gemini 2.0 Flash API                     │
│  - AI question generation (1st API call)                │
│  - Interview evaluation (2nd API call)                  │
└─────────────────────────────────────────────────────────┘
```

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 19 (with Hooks) | UI components, state management |
| **Framework** | Next.js 16 (App Router) | Server-side rendering, API routes |
| **AI** | Google Gemini 2.0 Flash | Question generation & evaluation |
| **Voice** | Web Speech API | Speech Recognition + Text-to-Speech |
| **Auth** | localStorage + SHA-256 | Client-side user management |
| **Integrity** | Face Detection API | Real-time proctoring |
| **Deployment** | Vercel | Serverless hosting, auto-scaling |
| **Build** | ESLint | Code quality assurance |
| **DevTools** | docx | Document generation (future) |

---

## 🔄 Complete Application Workflow

### 1. **Authentication Flow**

```
┌─────────────────────────────────────────────────┐
│         USER AUTHENTICATION WORKFLOW             │
└─────────────────────────────────────────────────┘

START
  │
  ▼
┌─────────────────────────────┐
│  User Visits Application    │
│  (http://localhost:3000)    │
└──────────────┬──────────────┘
               │
               ▼
       ┌───────────────────┐
       │ Authenticated?    │
       └───────────────────┘
         │                  │
      YES│                  │ NO
         │                  │
         ▼                  ▼
    ┌─────────────┐  ┌──────────────────┐
    │ Dashboard   │  │ Landing Page     │
    │ (Protected) │  │ (Auth Buttons)   │
    └─────────────┘  └────────┬─────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
                  SIGNUP               LOGIN
                    │                     │
                    ▼                     ▼
        ┌──────────────────────┐  ┌──────────────────────┐
        │ Signup Page          │  │ Login Page           │
        │ - Email input        │  │ - Email input        │
        │ - Password input     │  │ - Password input     │
        │ - Confirm password   │  │ - "Remember me"      │
        └──────────┬───────────┘  └──────────┬───────────┘
                   │                         │
                   ▼                         ▼
        ┌──────────────────────┐  ┌──────────────────────┐
        │ Hash Password (SHA256)│  │ Hash Password (SHA256)│
        │ Generate UUID        │  │ Verify Against Hash   │
        │ Store in localStorage│  │ Load Session Token    │
        └──────────┬───────────┘  └──────────┬───────────┘
                   │                         │
                   └────────────┬────────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │ Store Session Token   │
                    │ in localStorage       │
                    │ Redirect to Dashboard │
                    └───────────────────────┘
                                │
                                ▼
                           END (Logged In)
```

### 2. **Interview Setup Workflow**

```
┌──────────────────────────────────────────────────┐
│      INTERVIEW SETUP & CONFIGURATION FLOW         │
└──────────────────────────────────────────────────┘

START: User clicks "Start Interview"
  │
  ▼
┌──────────────────────────────────┐
│ Interview Setup Wizard - Step 1  │
│ (Progress: 25%)                  │
├──────────────────────────────────┤
│ Role Selection                   │
│ - Frontend Engineer              │
│ - Backend Engineer               │
│ - Full-Stack Engineer            │
│ - DevOps Engineer                │
│ - Product Manager                │
│ ... (20+ roles)                  │
└──────────────┬───────────────────┘
               │ User selects role
               ▼
┌──────────────────────────────────┐
│ Interview Setup Wizard - Step 2  │
│ (Progress: 50%)                  │
├──────────────────────────────────┤
│ Experience Level Selection       │
│ - Junior (0-2 years)             │
│ - Mid (2-5 years)                │
│ - Senior (5+ years)              │
│ - Lead/Manager                   │
└──────────────┬───────────────────┘
               │ User selects level
               ▼
┌──────────────────────────────────┐
│ Interview Setup Wizard - Step 3  │
│ (Progress: 75%)                  │
├──────────────────────────────────┤
│ Interview Type Selection         │
│ - Technical Interview            │
│ - Behavioral Interview           │
│ - Mixed (50/50)                  │
└──────────────┬───────────────────┘
               │ User selects type
               ▼
┌──────────────────────────────────┐
│ Interview Setup Wizard - Step 4  │
│ (Progress: 100%)                 │
├──────────────────────────────────┤
│ Tech Stack & Question Count      │
│ - Select tech stack (multi)      │
│ - Choose # of questions (3-10)   │
│ - Review selections              │
└──────────────┬───────────────────┘
               │ User confirms
               ▼
        ┌──────────────────┐
        │ Collect Config:  │
        │ {                │
        │  role,           │
        │  level,          │
        │  type,           │
        │  techStack,      │
        │  questionCount   │
        │ }                │
        └────────┬─────────┘
                 │
                 ▼
        ┌──────────────────────────────────┐
        │ Call API: /generate-questions    │
        │ POST with config                 │
        │ Timeout: 30 seconds              │
        └────────┬─────────────────────────┘
                 │
                 ▼
        ┌──────────────────────────────────┐
        │ Gemini 2.0 Flash Response:       │
        │ Returns JSON array of questions: │
        │ [                                │
        │   {                              │
        │     id: 1,                       │
        │     text: "Question...",         │
        │     category: "technical",       │
        │     difficulty: "medium",        │
        │     keyPoints: [...],            │
        │     idealAnswerHint: "..."       │
        │   },                             │
        │   ... (more questions)           │
        │ ]                                │
        └────────┬─────────────────────────┘
                 │
                 ▼
        ┌──────────────────────────────────┐
        │ Store Questions in State         │
        │ Save to sessionStorage           │
        │ Redirect to /session             │
        └────────┬─────────────────────────┘
                 │
                 ▼
            END (Ready for Interview)
```

### 3. **Live Interview Session Workflow**

```
┌──────────────────────────────────────────────────┐
│      LIVE INTERVIEW SESSION WORKFLOW              │
└──────────────────────────────────────────────────┘

START: Session page loads with questions
  │
  ▼
┌──────────────────────────────────────┐
│ Session Initialization               │
│ - Load questions from state          │
│ - Initialize Speech Recognition API  │
│ - Request webcam access (optional)   │
│ - Initialize ProctorMonitor          │
│ - Start elapsed time counter         │
└──────────────┬──────────────────────┘
               │
               ▼
        ┌─────────────────────────────────────┐
        │ FOR EACH QUESTION (Loop)            │
        │ Question Counter: 1 of 5, 2 of 5... │
        └─────────────────────────────────────┘
               │
               ▼
    ┌────────────────────────────────┐
    │ DISPLAY CURRENT QUESTION       │
    │ - Question text               │
    │ - Category badge              │
    │ - Difficulty badge            │
    │ - Timer starts                │
    └────────┬───────────────────────┘
             │
             ▼
    ┌────────────────────────────────┐
    │ TEXT-TO-SPEECH: Read Question  │
    │ - Use SpeechSynthesis API      │
    │ - Play question audio         │
    │ - User can read along         │
    └────────┬───────────────────────┘
             │
             ▼
    ┌────────────────────────────────┐
    │ USER ANSWERS QUESTION          │
    │                                │
    │ SPEECH RECOGNITION ACTIVE      │
    │ - Listen for mic input         │
    │ - Convert speech → text        │
    │ - Display live transcription   │
    │ - Show waveform visualization  │
    │ - Detect silence (>3 sec)      │
    │                                │
    │ PROCTORING MONITOR ACTIVE      │
    │ - Check for face presence      │
    │ - Detect tab switches          │
    │ - Track violations             │
    └────────┬───────────────────────┘
             │
             ▼
    ┌────────────────────────────────┐
    │ Silence Detected (3+ seconds)  │
    │ OR User clicks "Next Question" │
    │ OR Question timeout            │
    └────────┬───────────────────────┘
             │
             ▼
    ┌────────────────────────────────┐
    │ STORE QUESTION-ANSWER PAIR:    │
    │ {                              │
    │   questionId: 1,               │
    │   questionText: "...",         │
    │   answerText: "...",           │
    │   answerLength: "245 words",   │
    │   timestamp: <date>            │
    │ }                              │
    │                                │
    │ Append to transcript array     │
    │ Add to proctoring log          │
    └────────┬───────────────────────┘
             │
             ▼
    ┌────────────────────────────────┐
    │ AI Backchannel Response        │
    │ (Optional: Keep interview flow)│
    │ - "I see..." or "Go on..."     │
    │ - Keep user engaged            │
    │ - Read via Text-to-Speech      │
    └────────┬───────────────────────┘
             │
             ▼
    ┌────────────────────────────────┐
    │ Move to Next Question?         │
    │                                │
    │ ┌──────────────────────────┐   │
    │ │ IF more questions        │   │
    │ │ → Repeat loop (next Q)   │   │
    │ │                          │   │
    │ │ IF all questions done    │   │
    │ │ → Exit loop              │   │
    │ └──────────────────────────┘   │
    └────────┬───────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ INTERVIEW SESSION COMPLETE          │
│                                     │
│ Collected Data:                     │
│ - Full transcript (questions+ans)   │
│ - Proctoring violations log         │
│ - Audio durations                   │
│ - Session metadata (role, level)    │
└────────┬────────────────────────────┘
         │
         ▼
    ┌──────────────────────────────────┐
    │ Prepare Evaluation Payload       │
    │ {                                │
    │   config: {...},                 │
    │   questions: [...],              │
    │   transcript: [...],             │
    │   proctoring: {...}              │
    │ }                                │
    └────────┬─────────────────────────┘
             │
             ▼
        END (Ready for Evaluation)
```

### 4. **Feedback Generation & Evaluation Workflow**

```
┌──────────────────────────────────────────────────┐
│    TRANSCRIPT EVALUATION & FEEDBACK WORKFLOW      │
└──────────────────────────────────────────────────┘

START: Session complete, user sees "Evaluating..."
  │
  ▼
┌──────────────────────────────────────┐
│ Call API: /api/evaluate-transcript   │
│ POST full interview data             │
│ Timeout: 60 seconds                  │
└────────┬─────────────────────────────┘
         │
         ▼
┌────────────────────────────────────────────────┐
│ GEMINI 2.0 FLASH EVALUATION ENGINE             │
│                                                │
│ FOR EACH QUESTION-ANSWER PAIR:                 │
│                                                │
│ 1. GENERATE IDEAL ANSWER                       │
│    └─ Construct perfect answer for level       │
│                                                │
│ 2. ANALYZE CANDIDATE'S ANSWER                  │
│    ├─ Extract key concepts                     │
│    ├─ Compare to ideal answer                  │
│    ├─ Check technical accuracy                 │
│    └─ Assess completeness                      │
│                                                │
│ 3. CALCULATE CORRECTNESS SCORE (0-80)          │
│    ├─ Concepts covered: 40 points              │
│    ├─ Technical accuracy: 25 points            │
│    ├─ Depth & examples: 15 points              │
│    └─ Framework alignment: baseline            │
│                                                │
│ 4. CALCULATE DELIVERY SCORE (0-20)             │
│    ├─ Clarity & structure: 10 points           │
│    ├─ Confidence & fluency: 7 points           │
│    └─ Professional tone: 3 points              │
│                                                │
│ 5. GENERATE FEEDBACK                           │
│    ├─ What was done well                       │
│    ├─ What needs improvement                   │
│    ├─ Specific actionable suggestions          │
│    └─ Key points missed (from keyPoints array) │
│                                                │
│ 6. CATEGORIZE SCORE                            │
│    ├─ Technical accuracy category              │
│    ├─ Communication category                   │
│    ├─ Problem-solving category                 │
│    ├─ Delivery category                        │
│    └─ Completeness category                    │
│                                                │
└────────┬──────────────────────────────────────┘
         │
         ▼
┌────────────────────────────────────────────────┐
│ CALCULATE AGGREGATE SCORES                     │
│                                                │
│ Overall Score (0-100) =                        │
│   Average of all question scores               │
│                                                │
│ Category Scores (0-100 each) =                 │
│   Average of questions in category             │
│                                                │
│ Result:                                        │
│ {                                              │
│   overallScore: 78,                            │
│   categoryScores: {                            │
│     technical: 82,                             │
│     communication: 76,                         │
│     problemSolving: 71,                        │
│     delivery: 80,                              │
│     completeness: 79                           │
│   },                                           │
│   questionScores: [                            │
│     {                                          │
│       questionId: 1,                           │
│       correctnessScore: 75,                    │
│       deliveryScore: 18,                       │
│       totalScore: 93,                          │
│       feedback: "Excellent...",                │
│       keyPointsCovered: [...],                 │
│       keyPointsMissed: [...]                   │
│     },                                         │
│     ...                                        │
│   ]                                            │
│ }                                              │
│                                                │
└────────┬──────────────────────────────────────┘
         │
         ▼
┌────────────────────────────────────────────────┐
│ ADD PROCTORING ANALYSIS                        │
│                                                │
│ Summary:                                       │
│ - Total violations: 2                          │
│ - Tab switches: 1                              │
│ - No face detected: 1                          │
│ - Integrity score: 85/100                      │
│                                                │
└────────┬──────────────────────────────────────┘
         │
         ▼
┌────────────────────────────────────────────────┐
│ SAVE SESSION TO HISTORY                        │
│                                                │
│ Store in localStorage:                         │
│ {                                              │
│   sessionId: <uuid>,                           │
│   date: <timestamp>,                           │
│   role: "Frontend Engineer",                   │
│   level: "Mid",                                │
│   overallScore: 78,                            │
│   categoryScores: {...},                       │
│   questionScores: [...],                       │
│   proctoring: {...},                           │
│   fullTranscript: [...]                        │
│ }                                              │
│                                                │
└────────┬──────────────────────────────────────┘
         │
         ▼
┌────────────────────────────────────────────────┐
│ RETURN EVALUATION RESULTS                      │
│                                                │
│ Frontend receives full feedback object         │
│ Redirect to /feedback page                     │
│                                                │
└────────┬──────────────────────────────────────┘
         │
         ▼
        END (Display Feedback Page)
```

### 5. **Feedback Display & Visualization Workflow**

```
┌──────────────────────────────────────────────────┐
│     FEEDBACK PAGE DISPLAY WORKFLOW               │
└──────────────────────────────────────────────────┘

FEEDBACK PAGE LOADS (/feedback)
  │
  ▼
┌────────────────────────────────────┐
│ LOAD EVALUATION DATA FROM STATE    │
│ (Passed from session evaluation)   │
└────────┬─────────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│ RENDER OVERALL SCORE SECTION       │
│                                    │
│ ┌──────────────────────────────┐   │
│ │  Circular Progress Component │   │
│ │  Score: 78/100              │   │
│ │  Gauge: Visual circle (green)│   │
│ │  Interpretation:             │   │
│ │  - 90-100: Excellent         │   │
│ │  - 80-89: Very Good          │   │
│ │  - 70-79: Good               │   │
│ │  - 60-69: Fair               │   │
│ │  - <60: Needs Improvement    │   │
│ └──────────────────────────────┘   │
│                                    │
└────────┬─────────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│ RENDER CATEGORY BREAKDOWN          │
│                                    │
│ CategoryBar Component shows:        │
│ ┌──────────────────────────────┐   │
│ │ Technical:     ████████ 82   │   │
│ │ Communication: ███████  76   │   │
│ │ Problem-Solving: ██████ 71   │   │
│ │ Delivery:      ████████ 80   │   │
│ │ Completeness:  ███████  79   │   │
│ └──────────────────────────────┘   │
│                                    │
│ Color coding:                      │
│ - Green (80+): Strong              │
│ - Yellow (70-79): Good             │
│ - Orange (60-69): Needs work       │
│ - Red (<60): Critical              │
│                                    │
└────────┬─────────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│ RENDER PER-QUESTION ANALYSIS       │
│                                    │
│ FOR EACH QUESTION IN FEEDBACK:    │
│                                    │
│ ┌──────────────────────────────┐   │
│ │ Q1: Explain controlled vs... │   │
│ │ Status: ✓ Strong Response    │   │
│ │                              │   │
│ │ Score Breakdown:             │   │
│ │ - Correctness: 75/80         │   │
│ │ - Delivery: 18/20            │   │
│ │ - TOTAL: 93/100              │   │
│ │                              │   │
│ │ ✓ Key Points Covered:        │   │
│ │   • State management         │   │
│ │   • Controlled component     │   │
│ │                              │   │
│ │ ✗ Key Points Missed:         │   │
│ │   • Use cases for each       │   │
│ │                              │   │
│ │ 💡 Feedback:                 │   │
│ │ "Excellent understanding of  │   │
│ │  controlled vs uncontrolled  │   │
│ │  components. Consider more   │   │
│ │  practical examples of when  │   │
│ │  to use each approach."      │   │
│ │                              │   │
│ │ 🔧 Suggestions:              │   │
│ │ 1. Provide specific use cases│   │
│ │ 2. Include code examples     │   │
│ │ 3. Discuss performance impact│   │
│ └──────────────────────────────┘   │
│                                    │
│ (Repeat for all questions)         │
│                                    │
└────────┬─────────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│ RENDER PROCTORING SUMMARY          │
│                                    │
│ ┌──────────────────────────────┐   │
│ │ 🎖️  Integrity Report          │   │
│ │                              │   │
│ │ Total Violations: 2          │   │
│ │ • Tab switched: 1            │   │
│ │ • No face detected: 1        │   │
│ │                              │   │
│ │ Integrity Score: 85/100 ✓    │   │
│ │ Status: PASSED               │   │
│ └──────────────────────────────┘   │
│                                    │
└────────┬─────────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│ RENDER ACTION BUTTONS              │
│                                    │
│ ┌─────────────────────────────┐    │
│ │ [← Back to Dashboard]       │    │
│ │ [📥 Export as PDF]          │    │
│ │ [🔄 Try Another Interview]  │    │
│ │ [⭐ Share Results]           │    │
│ └─────────────────────────────┘    │
│                                    │
└────────┬─────────────────────────────┘
         │
         ▼
        END (Feedback displayed)
```

---

## 🔌 Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                     DATA FLOW OVERVIEW                        │
└──────────────────────────────────────────────────────────────┘

1. USER INPUT LAYER (Browser)
   │
   ├─→ User Registration Data
   │   └─→ Email + Password → SHA256 Hash → localStorage
   │
   ├─→ Interview Configuration
   │   └─→ Role, Level, Type, Tech Stack → State → API Call
   │
   ├─→ Audio Input (Microphone)
   │   └─→ Speech Recognition → Text Transcription → State
   │
   └─→ Proctoring Data
       └─→ Face Detection → Violations Log → State

2. CLIENT-SIDE STATE MANAGEMENT (React Hooks)
   │
   ├─→ User State
   │   ├─ currentUser: { email, id, createdAt }
   │   ├─ isAuthenticated: boolean
   │   └─ sessionToken: string
   │
   ├─→ Interview Setup State
   │   ├─ selectedRole: string
   │   ├─ experienceLevel: string
   │   ├─ interviewType: string
   │   ├─ techStack: array
   │   └─ questionCount: number
   │
   ├─→ Session State
   │   ├─ questions: array (from API)
   │   ├─ currentQuestionIndex: number
   │   ├─ transcript: array (Q&A pairs)
   │   ├─ liveText: string (current speech)
   │   ├─ sessionPhase: 'loading' | 'started' | 'completed'
   │   └─ elapsedTime: number
   │
   ├─→ Proctoring State
   │   ├─ violations: array
   │   ├─ violationCounts: object
   │   ├─ faceCount: number
   │   └─ proctorStatus: 'ok' | 'warning' | 'alert'
   │
   └─→ Feedback State
       ├─ overallScore: number
       ├─ categoryScores: object
       ├─ questionScores: array
       └─ proctoringSummary: object

3. API COMMUNICATION LAYER
   │
   ├─→ Request to /api/generate-questions
   │   │
   │   ├─ Method: POST
   │   ├─ Payload:
   │   │  {
   │   │    role: string,
   │   │    experienceLevel: string,
   │   │    interviewType: string,
   │   │    techStack: array,
   │   │    questionCount: number
   │   │  }
   │   │
   │   └─ Response:
   │      {
   │        questions: [
   │          {
   │            id: number,
   │            text: string,
   │            category: string,
   │            difficulty: string,
   │            keyPoints: array,
   │            idealAnswerHint: string
   │          },
   │          ...
   │        ]
   │      }
   │
   └─→ Request to /api/evaluate-transcript
       │
       ├─ Method: POST
       ├─ Payload:
       │  {
       │    config: { role, level, type },
       │    questions: array,
       │    transcript: array,
       │    proctoring: object
       │  }
       │
       └─ Response:
          {
            overallScore: number,
            categoryScores: object,
            questionScores: [
              {
                questionId: number,
                correctnessScore: number,
                deliveryScore: number,
                totalScore: number,
                feedback: string,
                keyPointsCovered: array,
                keyPointsMissed: array,
                suggestions: string
              },
              ...
            ],
            proctoringSummary: object
          }

4. EXTERNAL API LAYER (Server-Side)
   │
   └─→ Google Gemini API
       │
       ├─ Call 1: Question Generation
       │  └─ Input: Config → Gemini → Output: JSON array
       │
       └─ Call 2: Transcript Evaluation
          └─ Input: Questions + Transcript → Gemini → Output: Scores + Feedback

5. STORAGE LAYER (Browser)
   │
   └─→ localStorage
       │
       ├─ voxprep_users: array of users
       │  [
       │    {
       │      id: "uuid",
       │      email: "user@example.com",
       │      passwordHash: "sha256...",
       │      createdAt: timestamp
       │    },
       │    ...
       │  ]
       │
       ├─ voxprep_session_token: object
       │  {
       │    userId: "uuid",
       │    email: "user@example.com",
       │    token: "unique_token",
       │    createdAt: timestamp
       │  }
       │
       └─ voxprep_interview_history: array
          [
            {
              sessionId: "uuid",
              date: timestamp,
              role: string,
              level: string,
              overallScore: number,
              categoryScores: object,
              questionScores: array,
              proctoring: object,
              fullTranscript: array
            },
            ...
          ]

6. UI RENDERING LAYER
   │
   ├─→ Based on User State
   │   └─ If !authenticated → Show Login/Signup
   │   └─ If authenticated → Show Dashboard
   │
   ├─→ Based on Session State
   │   ├─ If phase='loading' → Show Spinner
   │   ├─ If phase='started' → Show Session UI
   │   └─ If phase='completed' → Show Feedback
   │
   └─→ Based on Proctoring State
       └─ Show violations in real-time during interview
```

---

## 🔐 State Management Architecture

```
┌──────────────────────────────────────────────────────────────┐
│              STATE MANAGEMENT TREE                            │
└──────────────────────────────────────────────────────────────┘

ROOT CONTEXT: AuthProvider (src/components/AuthProvider.js)
│
├─── user (object | null)
│    ├─ id: string (UUID)
│    ├─ email: string
│    ├─ createdAt: timestamp
│    └─ [Context provides via useAuth hook]
│
├─── isLoading (boolean)
│    └─ [True during initial session check]
│
├─── isAuthenticated (boolean)
│    └─ [Computed from user presence]
│
├─── Methods provided by context:
│    ├─ signup(email, password) → Promise<user>
│    ├─ login(email, password) → Promise<user>
│    ├─ logout() → void
│    └─ useAuth() → { user, isLoading, login, signup, logout, isAuthenticated }
│
└─── Storage:
     └─ localStorage: voxprep_session_token (survives page reload)

LOCAL COMPONENT STATE (Page-level)
│
├─── Interview Setup (src/app/interview/page.js)
│    ├─ step: 1 | 2 | 3 | 4
│    ├─ selectedRole: string
│    ├─ experienceLevel: string
│    ├─ interviewType: 'technical' | 'behavioral' | 'mixed'
│    ├─ techStack: string[]
│    ├─ questionCount: 3-10
│    └─ isLoading: boolean (while generating questions)
│
├─── Live Session (src/app/session/page.js)
│    ├─ sessionData: object | null
│    │  ├─ questions: array
│    │  ├─ role: string
│    │  ├─ level: string
│    │  └─ config: object
│    │
│    ├─ currentQ: number (question index)
│    ├─ phase: 'loading' | 'started' | 'question-answering' | 'completed'
│    ├─ transcript: array
│    │  [
│    │    { role: 'interviewer', text: '...' },
│    │    { role: 'candidate', text: '...' }
│    │  ]
│    │
│    ├─ liveText: string (current speech being transcribed)
│    ├─ aiMessage: string (AI's last response)
│    ├─ micActive: boolean
│    ├─ elapsedTime: number (seconds)
│    ├─ micError: string | null
│    ├─ cameraActive: boolean
│    ├─ proctorStatus: 'ok' | 'warning' | 'alert'
│    │
│    ├─ Refs (maintained separately from state):
│    │  ├─ recognitionRef: SpeechRecognition instance
│    │  ├─ timerRef: setInterval ID
│    │  ├─ videoRef: HTMLVideoElement
│    │  ├─ transcriptRef: current transcript array
│    │  └─ liveTextRef: current live text string
│    │
│    └─ Methods:
│       ├─ startListening()
│       ├─ stopListening()
│       ├─ moveToNextQuestion()
│       ├─ completeSession()
│       └─ handleViolationsUpdate(violations)
│
├─── Feedback Display (src/app/feedback/page.js)
│    ├─ feedback: object | null
│    │  ├─ overallScore: number
│    │  ├─ categoryScores: object
│    │  ├─ questionScores: array
│    │  ├─ proctoringSummary: object
│    │  └─ sessionMetadata: object
│    │
│    ├─ isLoading: boolean
│    ├─ exportFormat: 'pdf' | 'docx' | null
│    └─ Methods:
│       ├─ exportFeedback(format)
│       ├─ saveToHistory()
│       └─ startNewInterview()
│
└─── History Dashboard (src/app/history/page.js)
     ├─ sessions: array
     │  [
     │    {
     │      sessionId: "uuid",
     │      date: timestamp,
     │      role: string,
     │      level: string,
     │      score: number,
     │      duration: number
     │    },
     │    ...
     │  ]
     │
     ├─ filteredSessions: array (by role/level/score)
     ├─ sortBy: 'date' | 'score' | 'role'
     ├─ selectedSession: object | null
     └─ Methods:
        ├─ loadSessions()
        ├─ filterSessions(criteria)
        ├─ viewSessionDetail(sessionId)
        └─ deleteSession(sessionId)
```

---

## 🔄 Component Interaction Map

```
┌──────────────────────────────────────────────────────────────┐
│              COMPONENT COMMUNICATION FLOW                     │
└──────────────────────────────────────────────────────────────┘

[Root Layout]
    ├─ Wraps: AuthProvider
    ├─ Renders: Navbar + Page content
    └─ Provides: useAuth() hook to all children
         │
         ├─→ [AuthProvider] (Context)
         │   ├─ Manages: user, session, authentication
         │   └─ Provides: useAuth() hook
         │        │
         │        ├─→ useAuth().user
         │        ├─→ useAuth().isAuthenticated
         │        ├─→ useAuth().login()
         │        ├─→ useAuth().signup()
         │        └─→ useAuth().logout()
         │
         ├─→ [Navbar] (Component)
         │   ├─ Consumes: useAuth()
         │   ├─ Displays: user email + logout button
         │   └─ Links: Home, History, Dashboard
         │
         └─→ [Page Content]
             │
             ├─→ [Landing Page] (/)
             │   ├─ Consumes: useAuth()
             │   ├─ Renders: Features, CTA buttons
             │   ├─ Routes to: /signup or /login if !authenticated
             │   └─ Routes to: /interview if authenticated
             │
             ├─→ [Login/Signup Pages]
             │   ├─ Consumes: useAuth()
             │   ├─ Calls: login() or signup() on form submit
             │   └─ Routes to: /interview on success
             │
             ├─→ [ProtectedRoute] (Wrapper)
             │   ├─ Consumes: useAuth()
             │   ├─ Checks: isAuthenticated
             │   ├─ If false: redirects to /login
             │   └─ If true: renders wrapped component
             │        │
             │        ├─→ [Interview Setup Page]
             │        │   ├─ Local state: role, level, type, techStack
             │        │   ├─ UI: 4-step wizard
             │        │   ├─ Calls: /api/generate-questions (POST)
             │        │   ├─ Stores questions in state
             │        │   └─ Routes to: /session on completion
             │        │
             │        ├─→ [Session Page]
             │        │   ├─ Local state: questions, transcript, currentQ
             │        │   ├─ Renders: Current question + answer area
             │        │   │   │
             │        │   │   ├─→ [WaveformVisualizer]
             │        │   │   │   ├─ Props: isActive (mic status)
             │        │   │   │   └─ Displays: Real-time audio visualization
             │        │   │   │
             │        │   │   └─→ [ProctorMonitor]
             │        │   │       ├─ Props: videoRef, isActive
             │        │   │       ├─ Callback: onViolationsUpdate()
             │        │   │       ├─ Monitors: Face, tab switches
             │        │   │       └─ Updates: parent's proctorStatus
             │        │   │
             │        │   ├─ Web APIs:
             │        │   │   ├─ SpeechRecognition (mic input)
             │        │   │   ├─ SpeechSynthesis (read questions)
             │        │   │   └─ Face Detection (proctoring)
             │        │   │
             │        │   ├─ Calls: /api/evaluate-transcript (POST)
             │        │   ├─ On completion: Routes to /feedback
             │        │   └─ Stores session in history (localStorage)
             │        │
             │        ├─→ [Feedback Page]
             │        │   ├─ Local state: feedback object
             │        │   ├─ Renders:
             │        │   │   ├─→ [CircularProgress]
             │        │   │   │   ├─ Props: overallScore
             │        │   │   │   └─ Displays: Score as circle gauge
             │        │   │   │
             │        │   │   └─→ [CategoryBar]
             │        │   │       ├─ Props: categoryScores
             │        │   │       └─ Displays: Horizontal bars for each category
             │        │   │
             │        │   ├─ Displays: Per-question feedback
             │        │   ├─ Displays: Proctoring summary
             │        │   ├─ Actions: Export, Share, Try again
             │        │   └─ Routes to: /interview or /history
             │        │
             │        └─→ [History Page]
             │            ├─ Local state: sessions array
             │            ├─ Loads: all sessions from localStorage
             │            ├─ Displays: List of past interviews
             │            ├─ Filters: by role, level, score
             │            ├─ Click session: View detailed feedback
             │            └─ Routes to: /feedback or /interview


EXTERNAL API FLOWS
═══════════════════

[Session Page] 
    ├─ User completes all questions
    └─ Calls API: POST /api/evaluate-transcript
         │
         ├─ Request body:
         │  {
         │    config: { role, level, type },
         │    questions: [...],
         │    transcript: [...],
         │    proctoring: {...}
         │  }
         │
         ├─ Server calls: Gemini 2.0 Flash API
         │  └─ Gemini processes transcript and scores answers
         │
         ├─ Response:
         │  {
         │    overallScore,
         │    categoryScores,
         │    questionScores,
         │    proctoringSummary
         │  }
         │
         └─ [Feedback Page receives data]
            └─ Renders using CircularProgress + CategoryBar


[Interview Setup Page]
    ├─ User fills wizard form
    └─ Calls API: POST /api/generate-questions
         │
         ├─ Request body:
         │  {
         │    role,
         │    experienceLevel,
         │    interviewType,
         │    techStack,
         │    questionCount
         │  }
         │
         ├─ Server calls: Gemini 2.0 Flash API
         │  └─ Gemini generates interview questions
         │
         ├─ Response:
         │  {
         │    questions: [
         │      {
         │        id, text, category, difficulty,
         │        keyPoints, idealAnswerHint
         │      },
         │      ...
         │    ]
         │  }
         │
         └─ [Session Page receives questions]
            └─ Starts interview session
```

---

## � Error Handling & Edge Cases

### Authentication Error Handling

```javascript
// AuthProvider error flow
try {
  const hashedPassword = await hashPassword(password);
  
  // Check if user exists
  if (users.find(u => u.email === email && isLoginAttempt)) {
    throw new Error('User already exists');
  }
  
  // Registration successful
  const newUser = {
    id: generateId(),
    email,
    passwordHash: hashedPassword,
    createdAt: new Date()
  };
  
  saveUsers([...users, newUser]);
  saveSession(newUser);
  
} catch (error) {
  console.error('Auth error:', error);
  setError(error.message);
  // Display error to user in UI
}
```

**Common Issues:**
- Network timeout → Retry with exponential backoff
- Storage quota exceeded → Clear old sessions
- Session corrupted → Reset to login state

---

### Speech Recognition Error Handling

```javascript
// Session page: Graceful speech recognition recovery
recognitionRef.current.onerror = (event) => {
  console.error('Speech recognition error:', event.error);
  
  switch (event.error) {
    case 'no-speech':
      // User didn't speak, remind them
      setMicError('Please speak into your microphone');
      break;
      
    case 'audio-capture':
      // No microphone found
      setMicError('Microphone not found. Check permissions.');
      break;
      
    case 'network':
      // Network error
      setMicError('Network error. Check your connection.');
      break;
      
    default:
      // Attempt automatic retry
      if (recognitionRetryCountRef.current < MAX_RECOGNITION_RETRIES) {
        recognitionRetryCountRef.current++;
        setTimeout(() => startListening(), 1000);
      } else {
        setMicError('Too many retries. Please refresh.');
      }
  }
};
```

**Handled Scenarios:**
1. **No-speech timeout** → Display hint, auto-retry
2. **Audio capture failure** → Check microphone permissions
3. **Network error** → Show offline notification
4. **Multiple consecutive failures** → Prevent infinite retry loop

---

### API Error Handling

```javascript
// Example: /api/generate-questions error flow
export async function POST(request) {
  try {
    const { role, experienceLevel, ...config } = await request.json();
    
    if (!role || !experienceLevel) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('API key missing, returning mock questions');
      return NextResponse.json({
        questions: generateMockQuestions(role, experienceLevel, ...)
      });
    }
    
    const genAI = new GoogleGenerativeAI(apiKey);
    const response = await genAI.getGenerativeModel(...);
    
    // Parse response
    try {
      const questions = JSON.parse(response.text());
      return NextResponse.json({ questions });
    } catch (parseError) {
      // Gemini returned invalid JSON
      console.error('JSON parse error:', parseError);
      return NextResponse.json(
        { error: 'Invalid API response format' },
        { status: 500 }
      );
    }
    
  } catch (error) {
    if (error.message.includes('RATE_LIMIT')) {
      return NextResponse.json(
        { error: 'Rate limited. Please try again later.' },
        { status: 429 }
      );
    }
    
    if (error.message.includes('TIMEOUT')) {
      return NextResponse.json(
        { error: 'Request timeout. Try fewer questions.' },
        { status: 504 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

**Error Scenarios:**
- **400 Bad Request** — Missing/invalid parameters
- **401 Unauthorized** — Invalid API key
- **429 Too Many Requests** — Rate limit exceeded
- **504 Gateway Timeout** — Gemini API too slow
- **500 Internal Server Error** — Unexpected server error

---

### Proctoring Violation Handling

```javascript
// ProctorMonitor: Violation detection with debouncing
const addViolation = useCallback((type) => {
  const lastViolation = violationsRef.current[violationsRef.current.length - 1];
  
  // Don't log same violation twice within 2 seconds
  if (lastViolation && lastViolation.type === type) {
    const timeSinceLastViolation = Date.now() - lastViolation.timestamp;
    if (timeSinceLastViolation < 2000) {
      return; // Debounce
    }
  }
  
  const violation = {
    type,
    label: VIOLATION_LABELS[type],
    timestamp: Date.now(),
    time: new Date().toLocaleTimeString()
  };
  
  violationsRef.current = [...violationsRef.current, violation];
  setViolations([...violationsRef.current]);
  
  // Update violation counts
  violationCountsRef.current[type] = (violationCountsRef.current[type] || 0) + 1;
  setViolationCounts({ ...violationCountsRef.current });
  
  // Callback to parent
  if (onViolationsUpdate) {
    onViolationsUpdate(violationsRef.current);
  }
});
```

**Violation Types:**
- **no_face** — Grace period of 5 seconds before flagging
- **multiple_faces** — Immediately flagged
- **tab_switch** — Detected via visibility API
- **window_blur** — Detected via onblur event

---

## 🔒 Security Considerations

### Authentication Security

✅ **Implemented:**
- SHA-256 password hashing (never store plain passwords)
- Unique UUIDs for user IDs (not sequential)
- Session tokens stored securely in localStorage
- SessionStorage cleared on logout
- HTTPS enforcement on production (Vercel default)

⚠️ **Current Limitations:**
- No rate limiting on login attempts (vulnerable to brute force)
- No account lockout after failed attempts
- Passwords hashed on client-side only (not ideal for production)

**Recommended Improvements:**
```javascript
// Add rate limiting
const loginAttempts = {};

export async function POST(request) {
  const { email } = await request.json();
  const attempts = loginAttempts[email] || 0;
  
  if (attempts > 5) {
    // Check if last attempt was >15 min ago
    if (Date.now() - lastAttemptTime < 15 * 60 * 1000) {
      return NextResponse.json(
        { error: 'Too many login attempts. Try again later.' },
        { status: 429 }
      );
    }
    loginAttempts[email] = 0; // Reset
  }
  
  // Continue login logic...
  loginAttempts[email] = attempts + 1;
}
```

---

### API Security

✅ **Implemented:**
- GEMINI_API_KEY is server-side only (no NEXT_PUBLIC_ prefix)
- API key never exposed to browser
- Request validation on API routes
- CORS is implicit (same-origin only for browser)

⚠️ **Current Limitations:**
- No API rate limiting per user
- No request validation schemas
- No CSRF protection (not needed for JSON APIs)

---

### Data Privacy

✅ **Implemented:**
- User data stored locally in browser (not synced to server)
- No database of user credentials (localStorage only)
- Interview transcripts stay in browser
- Feedback data not transmitted externally

⚠️ **Considerations:**
- User data vulnerable if browser is compromised
- No backup if localStorage is cleared
- No cross-device sync

---

### HTTPS & Webcam Permissions

✅ **Implemented:**
- Vercel automatically uses HTTPS
- Webcam requires explicit user permission
- Browser blocks camera access on HTTP

---

## 🎯 Advanced Implementation Details

### Speech Recognition Implementation

```javascript
// Session page: How speech is captured and processed
const initializeRecognition = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  
  // Configuration
  recognition.language = 'en-US';
  recognition.continuous = true; // Keep listening without stopping
  recognition.interimResults = true; // Show partial results in real-time
  
  // On receiving interim results (while speaking)
  recognition.onresult = (event) => {
    let interimTranscript = '';
    let finalTranscript = '';
    
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      
      if (event.results[i].isFinal) {
        finalTranscript += transcript + ' ';
      } else {
        interimTranscript += transcript;
      }
    }
    
    // Update UI with live text
    setLiveText(interimTranscript || finalTranscript);
    
    // Update transcript when user stops talking
    if (finalTranscript) {
      transcriptRef.current.push({
        role: 'candidate',
        text: finalTranscript
      });
    }
  };
  
  return recognition;
};

// Start listening after question is read
const startListening = () => {
  if (recognitionRef.current && !isListeningRef.current) {
    recognitionRef.current.start();
    isListeningRef.current = true;
    setMicActive(true);
  }
};

// Stop listening on silence or explicit stop
const stopListening = () => {
  if (recognitionRef.current && isListeningRef.current) {
    recognitionRef.current.stop();
    isListeningRef.current = false;
    setMicActive(false);
    
    // Add AI backchannel phrase to simulate real interview
    const phrase = BACKCHANNEL_PHRASES[Math.floor(Math.random() * BACKCHANNEL_PHRASES.length)];
    setAiMessage(phrase);
  }
};
```

**Key Features:**
- **Continuous listening** — Doesn't stop after each phrase
- **Interim results** — Shows partial text while speaking
- **Silence detection** — Automatically stops after 3+ seconds of silence
- **Multiple retry logic** — Restarts if recognition fails

---

### Proctoring Implementation

```javascript
// ProctorMonitor: Real-time face detection
const checkForViolations = useCallback(async () => {
  if (isDetectingRef.current) return; // Prevent overlapping detections
  isDetectingRef.current = true;
  
  try {
    const videoElement = videoRef.current;
    if (!videoElement) return;
    
    // Use Face Detection API if available
    if (!('FaceDetector' in window)) {
      setProctorAvailable(false);
      return;
    }
    
    const detector = new window.FaceDetector({
      maxDetectedFaces: 5,
      fastMode: true
    });
    
    const detections = await detector.detect(videoElement);
    setFaceCount(detections.length);
    
    // Violation: No face detected
    if (detections.length === 0) {
      if (!noFaceStartRef.current) {
        noFaceStartRef.current = Date.now();
      } else if (Date.now() - noFaceStartRef.current > NO_FACE_GRACE_PERIOD) {
        addViolation('no_face');
        noFaceStartRef.current = null;
      }
    } else {
      noFaceStartRef.current = null;
    }
    
    // Violation: Multiple faces detected
    if (detections.length > 1) {
      addViolation('multiple_faces');
    }
    
  } catch (error) {
    console.error('Face detection error:', error);
  } finally {
    isDetectingRef.current = false;
  }
}, []);

// Tab switch detection
useEffect(() => {
  const handleVisibilityChange = () => {
    if (document.hidden && isActive) {
      addViolation('tab_switch');
    }
  };
  
  const handleWindowBlur = () => {
    if (isActive) {
      addViolation('window_blur');
    }
  };
  
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('blur', handleWindowBlur);
  
  return () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('blur', handleWindowBlur);
  };
}, [isActive]);
```

**Detection Intervals:**
- Face detection: Every 3 seconds (reduced to avoid lag)
- Tab switches: Immediate (visibility API)
- Window blur: Immediate (blur event)

---

### Feedback Generation Algorithm

```javascript
// Gemini evaluation prompt structure
const evaluationPrompt = `
You are a STRICT interview evaluator.

SCORING RUBRIC:
- Correctness Score (0-80): Technical accuracy, completeness, framework alignment
- Delivery Score (0-20): Clarity, confidence, professional tone
- Total: Correctness + Delivery (0-100)

EVALUATION PROCESS:
1. Generate ideal answer for "${experienceLevel}" level
2. Compare candidate's answer to ideal
3. Check coverage of key points: ${keyPoints.join(', ')}
4. Score correctness on:
   - Concepts covered (40 pts max)
   - Technical accuracy (25 pts max)
   - Depth & examples (15 pts max)
5. Score delivery on:
   - Clarity & structure (10 pts max)
   - Confidence & fluency (7 pts max)
   - Professional tone (3 pts max)
6. Generate specific feedback and suggestions

CANDIDATE'S ANSWER: "${candidateAnswer}"

Return JSON with structure:
{
  "correctnessScore": number,
  "deliveryScore": number,
  "feedback": "What they did well and what to improve",
  "keyPointsCovered": ["point1", "point2"],
  "keyPointsMissed": ["point3"],
  "suggestions": ["Suggestion 1", "Suggestion 2"]
}
`;
```

**Scoring Weights:**
- Correctness: 80% (technical knowledge)
- Delivery: 20% (communication)
- Category distribution across questions

---

## 📱 Browser Storage Strategy

### localStorage Structure

```javascript
// Complete localStorage schema
{
  // Users database
  "voxprep_users": [
    {
      id: "550e8400-e29b-41d4-a716-446655440000",
      email: "user@example.com",
      passwordHash: "abc123def456...",
      createdAt: 1716864000000
    }
  ],
  
  // Current session
  "voxprep_session_token": {
    userId: "550e8400-e29b-41d4-a716-446655440000",
    email: "user@example.com",
    token: "unique_token_string",
    createdAt: 1716864000000
  },
  
  // Interview history
  "voxprep_interview_history": [
    {
      sessionId: "550e8400-e29b-41d4-a716-446655440001",
      date: 1716864600000,
      role: "Frontend Engineer",
      level: "Mid",
      interviewType: "technical",
      overallScore: 78,
      categoryScores: {
        technical: 82,
        communication: 76,
        problemSolving: 71,
        delivery: 80,
        completeness: 79
      },
      questionScores: [
        {
          questionId: 1,
          question: "Explain controlled vs uncontrolled components",
          correctnessScore: 75,
          deliveryScore: 18,
          totalScore: 93,
          feedback: "...",
          keyPointsCovered: ["State management", "Controlled component"],
          keyPointsMissed: ["Use cases"],
          suggestions: ["Provide examples", "Discuss trade-offs"]
        }
      ],
      proctoring: {
        totalViolations: 1,
        violations: [
          { type: 'tab_switch', timestamp: 1716864900000, time: '2:34:56 PM' }
        ]
      },
      transcript: [
        { role: 'interviewer', text: 'Question...' },
        { role: 'candidate', text: 'Answer...' }
      ],
      duration: 480 // seconds
    }
  ]
}
```

**Storage Limits:**
- Typical browser: 5-10 MB
- Current app: ~500 KB per interview (with transcript)
- Supports ~10-20 interviews before reaching limit
- Solution: Implement cleanup or cloud sync

---

## 🔗 Request/Response Cycle Examples

### Complete Question Generation Flow

```
REQUEST:
POST /api/generate-questions
Content-Type: application/json

{
  "role": "Frontend Engineer",
  "experienceLevel": "Mid",
  "interviewType": "technical",
  "techStack": ["React", "TypeScript", "Node.js"],
  "questionCount": 5
}

INTERNAL PROCESSING:
1. Validate input parameters
2. Check API key availability
3. Build prompt with role/level context
4. Call Gemini 2.0 Flash API
5. Parse JSON response
6. Validate question structure
7. Format response

RESPONSE (Success 200):
{
  "questions": [
    {
      "id": 1,
      "text": "Explain the concept of controlled components in React and when you would use them.",
      "category": "technical",
      "difficulty": "medium",
      "keyPoints": [
        "State management in React",
        "Controlled components have value controlled by React state",
        "Uncontrolled components store value in DOM",
        "Form handling patterns in React"
      ],
      "idealAnswerHint": "A strong answer explains how controlled components maintain form state in React, contrasts with uncontrolled components, and provides examples of when each approach is appropriate."
    },
    {
      "id": 2,
      "text": "How do you optimize performance in a large React application?",
      "category": "technical",
      "difficulty": "hard",
      "keyPoints": [
        "Code splitting and lazy loading",
        "React.memo for memoization",
        "useCallback and useMemo hooks",
        "Virtual list for large lists",
        "Performance monitoring tools"
      ],
      "idealAnswerHint": "A strong answer covers multiple optimization techniques, discusses trade-offs, mentions profiling tools, and provides real examples."
    },
    // ... more questions
  ]
}

RESPONSE (Error - No API key):
{
  "questions": [
    {
      "id": 1,
      "text": "[Mock] Question about controlled components...",
      // Mock questions as fallback
    }
  ]
}

RESPONSE (Error - 504 Timeout):
{
  "error": "Request timeout. Try with fewer questions.",
  "statusCode": 504
}
```

### Complete Evaluation Flow

```
REQUEST:
POST /api/evaluate-transcript
Content-Type: application/json
Timeout: 60 seconds

{
  "config": {
    "role": "Frontend Engineer",
    "experienceLevel": "Mid",
    "interviewType": "technical"
  },
  "questions": [
    {
      "id": 1,
      "text": "Explain controlled vs uncontrolled components",
      "category": "technical",
      "difficulty": "medium",
      "keyPoints": [
        "State management in React",
        "Controlled: React manages state",
        "Uncontrolled: DOM manages state",
        "Use cases for each"
      ],
      "idealAnswerHint": "..."
    },
    // ... more questions
  ],
  "transcript": [
    {
      "role": "interviewer",
      "text": "Explain the concept of controlled components in React..."
    },
    {
      "role": "candidate",
      "text": "Controlled components are React components where the state is managed by React itself. The value of the component is controlled by the component's state and updated via onChange handlers. Uncontrolled components are where the DOM manages the state directly. I would use controlled components when I need to access the value immediately or validate input in real-time."
    },
    {
      "role": "interviewer",
      "text": "Go on..."
    },
    {
      "role": "candidate",
      "text": "Uncontrolled components are simpler to implement and useful for simple forms where you don't need real-time validation. They're more like traditional HTML forms."
    }
  ],
  "proctoring": {
    "violations": [
      { "type": "tab_switch", "timestamp": 1716864900000 }
    ],
    "violationCounts": {
      "tab_switch": 1,
      "no_face": 0,
      "multiple_faces": 0,
      "window_blur": 0
    }
  }
}

RESPONSE (Success 200):
{
  "overallScore": 78,
  "categoryScores": {
    "technical": 82,
    "communication": 76,
    "problemSolving": 71,
    "delivery": 80,
    "completeness": 79
  },
  "questionScores": [
    {
      "questionId": 1,
      "question": "Explain controlled vs uncontrolled components",
      "correctnessScore": 75,
      "deliveryScore": 18,
      "totalScore": 93,
      "feedback": "Excellent understanding of controlled vs uncontrolled components. Your explanation was clear and you correctly identified when to use each pattern. Consider explaining performance implications and edge cases in future practice.",
      "keyPointsCovered": [
        "State management in React",
        "Controlled: React manages state",
        "Uncontrolled: DOM manages state"
      ],
      "keyPointsMissed": [
        "Use cases for each"
      ],
      "suggestions": [
        "Provide more specific examples of when controlled components are necessary",
        "Discuss performance implications of each approach",
        "Mention validation patterns in controlled components"
      ]
    },
    // ... more question scores
  ],
  "proctoringSummary": {
    "totalViolations": 1,
    "violationBreakdown": {
      "tab_switch": 1,
      "no_face": 0
    },
    "integrityScore": 85,
    "status": "PASSED"
  }
}
```

---

## �📁 Project Structure

```
voxprep/
├── src/
│   ├── app/                           # Next.js App Router pages & API
│   │   ├── api/
│   │   │   ├── generate-questions/
│   │   │   │   └── route.js          # POST /api/generate-questions
│   │   │   │       - Calls Gemini to create custom questions
│   │   │   │       - Returns: JSON array of 5+ questions
│   │   │   │       - Timeout: 30 seconds
│   │   │   │
│   │   │   └── evaluate-transcript/
│   │   │       └── route.js          # POST /api/evaluate-transcript
│   │   │           - Analyzes candidate's transcript
│   │   │           - Scores on 5 categories (100 points)
│   │   │           - Returns: detailed feedback + analytics
│   │   │           - Timeout: 60 seconds
│   │   │
│   │   ├── feedback/
│   │   │   ├── page.js               # Feedback & results display page
│   │   │   └── feedback.css          # Styling for results
│   │   │       - Shows per-question scores
│   │   │       - Category performance breakdown
│   │   │       - Downloadable report
│   │   │
│   │   ├── history/
│   │   │   ├── page.js               # Interview history dashboard
│   │   │   └── history.css           # Styling for history
│   │   │       - Lists all past sessions
│   │   │       - Sortable by date/score/difficulty
│   │   │       - Click to review past feedback
│   │   │
│   │   ├── interview/
│   │   │   ├── page.js               # Interview setup wizard
│   │   │   └── interview.css         # Styling for wizard
│   │   │       - Step 1: Role & experience level
│   │   │       - Step 2: Interview type (technical/behavioral/mixed)
│   │   │       - Step 3: Tech stack selection
│   │   │       - Step 4: Question count choice
│   │   │       - Progress indicator
│   │   │
│   │   ├── session/
│   │   │   ├── page.js               # Live interview session
│   │   │   └── session.css           # Styling for session UI
│   │   │       - Real-time speech recognition
│   │   │       - Waveform visualization
│   │   │       - Proctoring monitor (embedded)
│   │   │       - Question display with timer
│   │   │       - Mic status indicator
│   │   │
│   │   ├── login/
│   │   │   ├── page.js               # Login page
│   │   │   └── login.css             # Styling for login
│   │   │
│   │   ├── signup/
│   │   │   ├── page.js               # Signup page
│   │   │   └── signup.css            # Styling for signup
│   │   │
│   │   ├── globals.css               # Global styles & design tokens
│   │   │   - CSS variables (colors, spacing, fonts)
│   │   │   - Reset styles
│   │   │   - Responsive breakpoints
│   │   │
│   │   ├── layout.js                 # Root layout (wraps all pages)
│   │   │   - AuthProvider wrapper
│   │   │   - Navbar component
│   │   │
│   │   └── page.js                   # Landing page (/)
│   │       - Feature showcase
│   │       - CTA buttons (Sign Up / Log In)
│   │       - Stats display
│   │
│   └── components/                   # Reusable React components
│       ├── AuthProvider.js           # Auth context + hooks
│       │   - User registration & login
│       │   - Session management
│       │   - useAuth() hook for protected routes
│       │
│       ├── ProtectedRoute.js         # Route guard component
│       │   - Redirects unauthorized users to login
│       │   - Wrapped around protected pages
│       │
│       ├── Navbar.js                 # Navigation bar
│       │   - Logo, links, user profile
│       │   - Logout functionality
│       │
│       ├── ProctorMonitor.js         # Webcam proctoring
│       │   - Face detection
│       │   - Violation tracking
│       │   - Real-time status display
│       │
│       ├── ProctorMonitor.css        # Proctoring UI styles
│       │
│       ├── WaveformVisualizer.js     # Audio waveform animation
│       │   - Real-time audio visualization
│       │   - Shows when mic is active
│       │
│       ├── CircularProgress.js       # Circular score display
│       │   - Shows overall interview score (0-100)
│       │
│       ├── CircularProgress.css      # Progress circle styles
│       │
│       ├── CategoryBar.js            # Category bar chart
│       │   - Horizontal bars for 5 categories
│       │   - Score breakdown visualization
│       │
│       └── CategoryBar.css           # Bar chart styles
│
├── public/                           # Static assets
│   └── (favicon, logos, images)
│
├── package.json                      # Dependencies & scripts
├── package-lock.json                 # Locked dependency versions
├── next.config.mjs                   # Next.js configuration
├── eslint.config.mjs                 # ESLint rules
├── jsconfig.json                     # Path aliases (@/components, @/app)
├── vercel.json                       # Vercel deployment config
├── generate-report.mjs               # Utility for report generation
├── AGENTS.md                         # Custom agent definitions
├── CLAUDE.md                         # Claude-specific instructions
├── README.md                         # This file
└── .env.example                      # Environment variables template
```

---

## 👤 User Journey

### 1️⃣ **Onboarding**
```
Landing Page → Sign Up → Create Account (email + password)
     ↓
   Login
     ↓
   Dashboard
```

### 2️⃣ **Interview Setup**
```
Start Interview → Interview Wizard (4 steps)
  ├─ Step 1: Role + Experience Level (Frontend Engineer / Junior / etc)
  ├─ Step 2: Interview Type (Technical / Behavioral / Mixed)
  ├─ Step 3: Tech Stack (React, Node.js, AWS, etc)
  └─ Step 4: Question Count (3-10 questions)
     ↓
  Generate Questions (API call to Gemini)
     ↓
  Loading... (displaying generated questions)
```

### 3️⃣ **Live Interview Session**
```
Session Starts → Show Question 1
  ├─ Read question aloud (TTS)
  ├─ Candidate speaks answer (Speech Recognition)
  ├─ Waveform visualizes audio in real-time
  ├─ Proctoring monitor watches for violations
  └─ Store transcript & proctoring data
     ↓
  Next Question (repeat until all done)
     ↓
  Session Complete → Show Loading Spinner
```

### 4️⃣ **Feedback & Analysis**
```
Evaluate Transcript (API call to Gemini)
  ├─ Run scoring rubric (Correctness + Delivery)
  ├─ Generate per-question feedback
  └─ Calculate category scores
     ↓
  Feedback Page
  ├─ Overall score (0-100)
  ├─ Category breakdown (5 bars)
  ├─ Per-question scores + analysis
  ├─ Key points covered/missed
  └─ Improvement suggestions
     ↓
  Save Session to History
```

### 5️⃣ **Progress Tracking**
```
History Dashboard
  ├─ List all sessions (date, role, score)
  ├─ Sort by date/score/difficulty
  ├─ Click session to view past feedback
  └─ Visualize improvement trends
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 18+** — JavaScript runtime
- **npm or yarn** — Package manager
- **Git** — Version control (optional, for cloning)
- **Google Gemini API key** — For AI features (free tier available at [ai.google.dev](https://ai.google.dev/))
- **Modern browser** — Chrome 90+, Edge 90+, or Safari 14+ (for Web Speech API support)
- **Microphone** — For voice input
- **Webcam** (optional) — For proctoring features

### Installation & Setup

#### Step 1: Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/voxprep.git
cd voxprep
```

#### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages listed in `package.json`:
- Next.js 16
- React 19
- Google Generative AI SDK
- ESLint for code quality

#### Step 3: Configure Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Google Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

**How to get a Gemini API key:**
1. Go to [ai.google.dev](https://ai.google.dev/)
2. Click "Get API Key" and sign in with your Google account
3. Create a new API key (free tier available)
4. Copy the key and paste it into `.env.local`

#### Step 4: Start Development Server
```bash
npm run dev
```

The application will start at `http://localhost:3000`

```
> next dev

▲ Next.js 16.2.3
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.5s
```

**Open your browser and navigate to:** `http://localhost:3000`

#### Step 5: Create Test Account & Practice
1. Click "Sign Up" on the landing page
2. Create an account (email: `test@example.com`, password: `Test123!`)
3. Log in
4. Click "Start Interview"
5. Complete the interview setup wizard
6. Practice your first interview!

---

## ⚙️ Configuration

### Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `GEMINI_API_KEY` | Yes | Google Gemini API key for AI features | `AIzaSy...` |
| `NODE_ENV` | No | Environment mode | `development` or `production` |

### Next.js Configuration (`next.config.mjs`)

Currently, the configuration is minimal and uses Next.js defaults. To customize:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add custom config here
  // Example: experimental features, custom webpack config, etc
};

export default nextConfig;
```

### Path Aliases (`jsconfig.json`)

Path aliases are configured for cleaner imports:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

**Usage in code:**
```javascript
// Instead of: import AuthProvider from '../../../components/AuthProvider';
import AuthProvider from '@/components/AuthProvider';
```

---

## 🛠️ Development

### Available Scripts

| Script | Purpose | Command |
|--------|---------|---------|
| **dev** | Start development server (hot-reload enabled) | `npm run dev` |
| **build** | Build for production | `npm run build` |
| **start** | Run production build locally | `npm start` |
| **lint** | Check code quality with ESLint | `npm run lint` |

### Development Workflow

#### 1. Start Development Server
```bash
npm run dev
```

**Features:**
- Hot Module Replacement (HMR) — Changes reflect instantly
- Fast refresh — React state is preserved during edits
- Console errors shown in browser

#### 2. Making Changes

**Frontend Changes (React Components):**
- Edit files in `src/app/` or `src/components/`
- Changes automatically reload in browser (no page refresh needed)

**API Changes:**
- Edit files in `src/app/api/`
- Restart dev server if not detected automatically: `Ctrl+C` then `npm run dev`

**Styling:**
- Modify `.css` files
- Changes reflect instantly

#### 3. Testing Locally

**Test Interview Flow:**
1. Start app: `npm run dev`
2. Sign up or log in
3. Click "Start Interview"
4. Complete setup wizard
5. Speak your answers (ensure microphone is enabled)
6. Review feedback

**Check Console for Errors:**
- Open browser DevTools: `F12` or `Ctrl+Shift+I`
- Check "Console" tab for any errors
- Check "Network" tab to see API calls

### Code Quality

#### Run ESLint
```bash
npm run lint
```

This checks for:
- Syntax errors
- Undefined variables
- Unused imports
- Code style violations

#### Fix Linting Issues Automatically
```bash
npm run lint -- --fix
```

---

## 🚢 Deployment

### Option 1: Deploy to Vercel (Recommended)

Vercel is the official Next.js hosting platform with zero-config deployment.

#### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/voxprep&env=GEMINI_API_KEY&envDescription=Google%20Gemini%20API%20key%20for%20AI%20features&envLink=https://ai.google.dev/)

#### Manual Deployment

**Step 1: Push to GitHub**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

**Step 2: Import on Vercel**
1. Go to [vercel.com/new](https://vercel.com/new)
2. Select "Import Git Repository"
3. Paste your GitHub repository URL
4. Click "Import"

**Step 3: Configure Environment**
1. In Vercel dashboard, go to project settings → "Environment Variables"
2. Add `GEMINI_API_KEY` with your API key value
3. Click "Save"

**Step 4: Deploy**
1. Click "Deploy"
2. Wait for build to complete (2-3 minutes)
3. Your app is live at `https://your-app.vercel.app`

#### Important Deployment Notes

- **API Timeout Configuration:**
  - `generate-questions` endpoint: 30 seconds max (Vercel Hobby limit)
  - `evaluate-transcript` endpoint: 60 seconds max (for large transcripts)
  
- **Environment Security:**
  - `GEMINI_API_KEY` is server-side only (no `NEXT_PUBLIC_` prefix)
  - Never exposed to browser clients
  - Safe to commit configuration files

- **Serverless Functions:**
  - API routes auto-scale with traffic
  - No server management needed
  - Free tier supports up to 3 deployments per day

- **Database Alternative:**
  - Currently uses browser `localStorage` for user data
  - To scale to multiple devices, consider adding:
    - MongoDB/PostgreSQL for persistent storage
    - NextAuth.js for enterprise authentication
    - Redis for session caching

### Option 2: Self-Hosted (Docker)

**Create a Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

**Build and Run:**
```bash
docker build -t voxprep .
docker run -p 3000:3000 -e GEMINI_API_KEY=your_key voxprep
```

---

## 📡 API Documentation

### 1. Generate Questions Endpoint

**Endpoint:** `POST /api/generate-questions`

**Request:**
```javascript
{
  "role": "Frontend Engineer",
  "experienceLevel": "Mid",
  "interviewType": "technical",
  "techStack": ["React", "TypeScript", "Node.js"],
  "questionCount": 5
}
```

**Response (Success):**
```json
{
  "questions": [
    {
      "id": 1,
      "text": "Explain the difference between controlled and uncontrolled components in React.",
      "category": "technical",
      "difficulty": "medium",
      "keyPoints": [
        "State management in React",
        "Controlled: React manages form state",
        "Uncontrolled: DOM manages form state",
        "Use cases for each"
      ],
      "idealAnswerHint": "A strong answer covers state management, controlled component pattern, uncontrolled component pattern, and practical use cases for each."
    },
    ...
  ]
}
```

**Error Response:**
```json
{
  "error": "API key missing or invalid",
  "questions": [/* mock questions */]
}
```

**Timeout:** 30 seconds

---

### 2. Evaluate Transcript Endpoint

**Endpoint:** `POST /api/evaluate-transcript`

**Request:**
```javascript
{
  "config": {
    "role": "Frontend Engineer",
    "experienceLevel": "Mid",
    "interviewType": "technical"
  },
  "questions": [/* array of question objects from generate-questions */],
  "transcript": [
    { "role": "interviewer", "text": "Explain the difference between..." },
    { "role": "candidate", "text": "Controlled components are... uncontrolled components are..." },
    ...
  ],
  "proctoring": {
    "violations": ["tab_switch"],
    "violationCounts": { "tab_switch": 1 }
  }
}
```

**Response (Success):**
```json
{
  "overallScore": 78,
  "categoryScores": {
    "technical": 82,
    "communication": 76,
    "problemSolving": 71,
    "delivery": 80,
    "completeness": 79
  },
  "questionScores": [
    {
      "questionId": 1,
      "question": "Explain the difference...",
      "correctnessScore": 75,
      "deliveryScore": 18,
      "totalScore": 93,
      "feedback": "Excellent understanding of controlled vs uncontrolled components...",
      "keyPointsCovered": ["State management in React", "Controlled component pattern"],
      "keyPointsMissed": ["Use cases for each"],
      "suggestions": "Consider explaining more about when to use uncontrolled components..."
    },
    ...
  ],
  "proctoringSummary": {
    "totalViolations": 1,
    "violationBreakdown": {
      "tab_switch": 1
    }
  }
}
```

**Timeout:** 60 seconds

---

## 🎨 Component Guide

### AuthProvider Component

**Location:** `src/components/AuthProvider.js`

**Purpose:** Centralized authentication and session management

**Provided Hook:**
```javascript
const { user, isLoading, login, signup, logout, isAuthenticated } = useAuth();
```

**Features:**
- User registration with email/password
- Login with SHA-256 password hashing
- Session persistence in localStorage
- Automatic session restoration on page reload

**Usage:**
```javascript
'use client';
import { useAuth } from '@/components/AuthProvider';

export default function MyComponent() {
  const { user, logout } = useAuth();
  
  return (
    <div>
      <p>Welcome, {user?.email}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

### ProtectedRoute Component

**Location:** `src/components/ProtectedRoute.js`

**Purpose:** Route-level authentication guard

**Features:**
- Redirects unauthenticated users to login page
- Shows loading state while checking auth
- Prevents flickering of protected content

**Usage:**
```javascript
import ProtectedRoute from '@/components/ProtectedRoute';

export default function SessionPage() {
  return (
    <ProtectedRoute>
      {/* Page content only visible to authenticated users */}
    </ProtectedRoute>
  );
}
```

---

### ProctorMonitor Component

**Location:** `src/components/ProctorMonitor.js`

**Purpose:** Real-time webcam monitoring and integrity checking

**Key Features:**
- Face detection via browser API
- Violation detection:
  - No face detected (> 5 seconds)
  - Multiple faces
  - Tab switching
  - Window blur (loses focus)
- Violation logging with timestamps

**Props:**
```javascript
<ProctorMonitor 
  videoRef={videoRef}              // Ref to video element
  isActive={true}                   // Enable/disable monitoring
  onViolationsUpdate={(violations) => {}} // Callback when violations occur
/>
```

**Violations Returned:**
```javascript
{
  type: 'no_face' | 'multiple_faces' | 'tab_switch' | 'window_blur',
  label: 'Human-readable label',
  timestamp: 1234567890,
  time: '2:30:45 PM'
}
```

---

### WaveformVisualizer Component

**Location:** `src/components/WaveformVisualizer.js`

**Purpose:** Real-time audio visualization during speech

**Features:**
- Animated waveform bars
- Shows frequency spectrum
- Responds to microphone input
- Indicates when audio is detected

**Usage:**
```javascript
<WaveformVisualizer isActive={micActive} />
```

---

### CircularProgress Component

**Location:** `src/components/CircularProgress.js`

**Purpose:** Display overall interview score in circular format

**Props:**
```javascript
<CircularProgress 
  score={78}          // 0-100
  radius={60}         // Circle radius in pixels
  strokeWidth={6}     // Stroke thickness
/>
```

---

### CategoryBar Component

**Location:** `src/components/CategoryBar.js`

**Purpose:** Horizontal bar chart for 5 performance categories

**Props:**
```javascript
<CategoryBar 
  data={{
    technical: 82,
    communication: 76,
    problemSolving: 71,
    delivery: 80,
    completeness: 79
  }}
/>
```

---

## 🔑 Key Technologies Deep-Dive

### Google Gemini 2.0 Flash

**Why Gemini?**
- **Speed:** Flash model optimized for low-latency responses
- **Quality:** State-of-the-art reasoning for evaluating interview answers
- **Cost-effective:** Reasonably priced for education use
- **Flexible:** Handles both question generation and complex evaluation tasks

**How It's Used:**

1. **Question Generation:**
   - Input: Role, level, type, tech stack
   - Output: JSON array of 5+ questions with key points
   - Latency: ~2-5 seconds

2. **Interview Evaluation:**
   - Input: Questions + complete transcript
   - Output: Scores (0-100) + per-question feedback
   - Latency: ~5-10 seconds for full evaluation

**Prompt Engineering Strategy:**
- Explicit instructions for JSON output format
- Scoring rubric included in prompt (80/20 split)
- Key points validation for correctness assessment
- Strict formatting requirements to ensure parseable responses

---

### Web Speech API

**Components:**

1. **SpeechRecognition API:**
   - Converts spoken audio → text in real-time
   - Transcribes candidate answers
   - Language: English (US) by default
   - Fallback: Graceful degradation for unsupported browsers

2. **SpeechSynthesis API:**
   - Converts text → spoken audio
   - Reads interview questions aloud
   - Uses device's default voice
   - Allows AI to "respond" naturally

**Browser Support:**
| Browser | Speech Recognition | Text-to-Speech |
|---------|-------------------|-----------------|
| Chrome | ✅ Yes | ✅ Yes |
| Edge | ✅ Yes | ✅ Yes |
| Safari | ✅ Yes (14+) | ✅ Yes |
| Firefox | ❌ No | ⚠️ Limited |

---

### Face Detection API

**Purpose:** Ensure test-taker presence and focus

**Capabilities:**
- Detects presence/absence of faces
- Counts number of faces in frame
- Works with standard webcam

**Browser Support:**
- Chrome 90+
- Edge 90+
- Requires HTTPS (available on Vercel automatically)

**Violations Tracked:**
- No face (candidate absent)
- Multiple faces (unauthorized assistance)
- Face turned away (inattention)

---

### localStorage vs. Cloud Database

**Current Approach:** Browser-based localStorage
- ✅ No server maintenance required
- ✅ Works offline (after initial load)
- ✅ Fast client-side access
- ❌ Data isolated per browser
- ❌ Not suitable for multi-device usage

**Future: Cloud Database Option**

To scale to multi-device support:

```javascript
// Example: Add MongoDB
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);

export async function saveUser(email, passwordHash) {
  const db = client.db('voxprep');
  return db.collection('users').insertOne({
    email,
    passwordHash,
    createdAt: new Date()
  });
}
```

---

## 🌐 Browser & Compatibility Requirements

### Minimum Requirements

| Feature | Requirement | Notes |
|---------|------------|-------|
| **ES2020 JavaScript** | Modern browser | Chrome 80+, Firefox 78+, Safari 14+ |
| **Web Speech API** | Chrome 90+, Edge 90+, Safari 14.1+ | Firefox has limited support |
| **Face Detection** | Chrome 90+, Edge 90+ | Via FaceDetector API |
| **HTTPS** | Required | For camera/microphone access |
| **Microphone** | Required | For voice input |
| **Webcam** | Optional | For proctoring features |

### Recommended Setup

- **Browser:** Chrome/Edge 95+ or Safari 15+
- **OS:** Windows 10+, macOS 11+, or Ubuntu 20.04+
- **Hardware:** 2+ GB RAM, 4+ Mbps internet connection
- **Peripherals:** Microphone (external recommended), Optional webcam

### Troubleshooting Browser Issues

**Microphone not detected:**
1. Check browser permissions: Settings → Privacy → Microphone
2. Test microphone in browser: chrome://settings/content/microphone
3. Ensure microphone is enabled in OS settings
4. Restart browser

**Speech recognition not working:**
1. Refresh page
2. Check browser console (F12) for errors
3. Ensure using Chrome, Edge, or Safari
4. Verify internet connection (speech recognition needs cloud)

**Camera/Face detection not working:**
1. Check HTTPS connection (required)
2. Verify camera permissions in browser
3. Ensure Face Detection API is supported
4. Try incognito mode to rule out extensions

---

## 🐛 Troubleshooting

### Common Issues

#### Issue: "GEMINI_API_KEY is missing"

**Cause:** Environment variable not set

**Solution:**
1. Verify `.env.local` exists in project root
2. Check it contains: `GEMINI_API_KEY=your_actual_key`
3. Restart dev server: `Ctrl+C` then `npm run dev`
4. Verify key is valid at [ai.google.dev](https://ai.google.dev/)

---

#### Issue: Microphone Permission Denied

**Cause:** Browser permission denied

**Solution:**
1. Open browser settings
2. Find "Privacy & Security" → "Site Settings" → "Microphone"
3. Find your app's URL and change to "Allow"
4. Reload page and try again

---

#### Issue: "Face Detection API not available"

**Cause:** Browser doesn't support API or not HTTPS

**Solution:**
1. Use Chrome/Edge 90+ or Safari 15+
2. Ensure HTTPS connection (for local: use `localhost`)
3. Check console for specific error messages
4. Proctoring is optional; app still works without it

---

#### Issue: Questions Generation Timeout

**Cause:** API call takes >30 seconds

**Solution:**
1. Check internet connection
2. Verify API key is valid and has quota
3. Try with fewer questions (e.g., 3 instead of 5)
4. Check Google Cloud Console for rate limits

---

#### Issue: Interview session keeps disconnecting

**Cause:** Network interruption

**Solution:**
1. Check internet connection stability
2. Move closer to WiFi router
3. Disable VPN (if using)
4. Try wired connection if available

---

## 📊 Performance Optimization

### Current Optimizations

- **Lazy loading:** Components load only when needed
- **Speech recognition caching:** Reuses instance across questions
- **Efficient re-renders:** React hooks prevent unnecessary updates
- **CSS optimization:** Minimal external dependencies

### Potential Future Improvements

1. **Image optimization:**
   - Use Next.js Image component
   - Implement WEBP format with fallbacks

2. **Code splitting:**
   - Dynamic imports for heavy components
   - Reduce initial bundle size

3. **Caching strategy:**
   - Service Worker for offline mode
   - API response caching

4. **Database indexing:**
   - When migrating to cloud database
   - Index frequently queried fields

---

## 🤝 Contributing

We welcome contributions! Here's how to get involved:

### Before You Start

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly: `npm run dev` + manual testing

### Code Standards

- Follow existing code style
- Run ESLint before committing: `npm run lint`
- Write meaningful commit messages
- Test in multiple browsers (Chrome, Edge, Safari)

### Submitting Changes

1. Push to your fork: `git push origin feature/amazing-feature`
2. Create a Pull Request on GitHub
3. Describe your changes clearly
4. Link any related issues
5. Wait for code review

### Reporting Issues

If you find a bug:
1. Check if issue already exists
2. Create new issue with:
   - Browser and OS version
   - Steps to reproduce
   - Expected vs. actual behavior
   - Screenshots if applicable

---

## 📝 License

This project is **private** and proprietary. All rights reserved.

For licensing inquiries, contact the project maintainers.

---

## 📞 Support & Contact

- **Documentation:** See this README
- **Issues:** Create GitHub issues for bugs/features
- **Email:** [your-email@example.com]
- **Discussions:** GitHub Discussions tab

---

## 🎓 Learning Resources

### Web Speech API
- [MDN Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Web Speech Examples](https://www.html5rocks.com/en/tutorials/webaudio/intro/)

### Google Gemini API
- [Official Documentation](https://ai.google.dev/docs)
- [API Reference](https://ai.google.dev/docs/api_python_reference)
- [Prompt Engineering Guide](https://ai.google.dev/tips)

### Next.js
- [Official Next.js Docs](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app/building-your-application/routing)

### React Hooks
- [Hooks API Reference](https://react.dev/reference/react/hooks)
- [Patterns & Best Practices](https://react.dev/learn)

---

## 🚀 Roadmap

### Phase 1 (Current) ✅
- AI question generation
- Real-time voice interviews
- Comprehensive evaluation
- Proctoring basics
- Client-side authentication

### Phase 2 (Planned)
- Multi-device sync with cloud database
- Interview history export (PDF/DOCX)
- Advanced proctoring (eye-tracking, keystroke analytics)
- Collaborative practice (interview with peers)
- Mobile app

### Phase 3 (Future)
- Machine learning improvements to scoring
- Personalized learning paths
- Interview coaching videos
- Integration with job boards
- Enterprise team features

---

**Last Updated:** May 2026  
**Version:** 0.1.0  
**Status:** Active Development

---

## 🧪 Testing & Quality Assurance

### Manual Testing Checklist

#### Authentication Flow
- [ ] **Signup** — Create new account with valid email/password
- [ ] **Signup Error** — Try duplicate email (should fail)
- [ ] **Password Hash** — Verify password is hashed before storage
- [ ] **Login** — Log in with created account
- [ ] **Login Error** — Try invalid password (should fail)
- [ ] **Session Persistence** — Reload page, user should remain logged in
- [ ] **Logout** — Click logout, should redirect to login page
- [ ] **Protected Routes** — Try accessing /session without login (should redirect)

#### Interview Setup Wizard
- [ ] **Step 1** — Select role from dropdown
- [ ] **Step 2** — Select experience level
- [ ] **Step 3** — Select interview type (technical/behavioral/mixed)
- [ ] **Step 4** — Select tech stack (multi-select) and question count
- [ ] **Progress Bar** — Verify progress bar fills correctly (25% per step)
- [ ] **Question Generation** — Verify API call completes within 30s
- [ ] **Error Handling** — Simulate network error (should show fallback/retry)
- [ ] **Next Button** — Verify button disabled until all fields filled

#### Live Interview Session
- [ ] **Load Questions** — Verify all questions load from API
- [ ] **First Question** — Displayed and read aloud (TTS)
- [ ] **Microphone Access** — Browser requests mic permission
- [ ] **Speech Recognition** — Speak clearly, verify transcription appears
- [ ] **Live Text** — See partial text while speaking
- [ ] **Question Change** — Click "Next" or wait for silence, moves to next question
- [ ] **Waveform Visualization** — See waves during speech
- [ ] **Session Timer** — Elapsed time increases
- [ ] **All Questions** — Complete all questions in setup
- [ ] **Session Completion** — After last question, show evaluation loading
- [ ] **Error Recovery** — Mic error → Shows hint → Auto-retry

#### Proctoring Monitor
- [ ] **Webcam Permission** — Browser requests camera access
- [ ] **Face Detection** — Show face count (0, 1, 2+)
- [ ] **Tab Switch Violation** — Switch tabs, verify violation logged
- [ ] **Window Blur Violation** — Click outside window, verify violation
- [ ] **No Face Violation** — Leave frame, after 5s verify violation
- [ ] **Violation Log** — Display list of violations with timestamps
- [ ] **Session Continues** — Violations don't interrupt interview

#### Feedback Display
- [ ] **Overall Score** — Shows 0-100 score with gauge
- [ ] **Category Bars** — Show 5 categories with scores
- [ ] **Per-Question Scores** — Display each question with:
  - Correctness/Delivery breakdown
  - Key points covered/missed
  - Feedback text
- [ ] **Proctoring Summary** — Show integrity violations count
- [ ] **Export Button** — (Future) Can export as PDF/DOCX
- [ ] **Back to Dashboard** — Navigate back without losing data

#### History Dashboard
- [ ] **Load Sessions** — Display all past interview sessions
- [ ] **Session List** — Show date, role, score, duration
- [ ] **Sort/Filter** — Filter by role, level, or date
- [ ] **View Session** — Click session, view detailed feedback
- [ ] **Delete Session** — Remove session from history (optional)

### Automated Testing (Future)

```javascript
// Example Jest test setup
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Interview from '@/app/interview/page';

describe('Interview Setup', () => {
  test('renders all 4 wizard steps', () => {
    render(<Interview />);
    expect(screen.getByText(/Select Your Role/i)).toBeInTheDocument();
  });
  
  test('generates questions on wizard completion', async () => {
    render(<Interview />);
    
    // Fill wizard form
    fireEvent.click(screen.getByText('Frontend Engineer'));
    fireEvent.click(screen.getByText('Mid'));
    fireEvent.click(screen.getByText('Technical'));
    fireEvent.click(screen.getByText('Confirm'));
    
    // Wait for API call
    await waitFor(() => {
      expect(screen.getByText(/Ready to Start/i)).toBeInTheDocument();
    });
  });
  
  test('shows error on API failure', async () => {
    // Mock failed API response
    jest.mock('next/navigation', () => ({
      // Mock implementation
    }));
    
    render(<Interview />);
    // ... test error handling
  });
});
```

---

## ⭐ Best Practices & Conventions

### Code Organization

✅ **Frontend Component Structure:**
```
Component.js          # Main component logic
Component.css         # Scoped styles
index.js             # (Optional) Export for barrel imports
types.js             # (Optional) TypeScript types
```

✅ **File Naming:**
- Components: `PascalCase` (e.g., `ProctorMonitor.js`)
- Utilities: `camelCase` (e.g., `generateId.js`)
- Styles: Match component name (e.g., `ProctorMonitor.css`)
- Pages: `camelCase` (e.g., `interview/page.js`)
- API Routes: `kebab-case` (e.g., `generate-questions/route.js`)

✅ **Import Conventions:**
```javascript
// Order imports by category
import React, { useState } from 'react';        // React
import Link from 'next/link';                   // Next.js
import { useAuth } from '@/components/Auth...'; // App imports
import './styles.css';                          // Styles last
```

---

### Performance Best Practices

✅ **Component Optimization:**
```javascript
// Use React.memo for components that re-render frequently
const CircularProgress = React.memo(({ score }) => (
  <div>Score: {score}</div>
));

// Use useCallback for functions passed as props
const handleClick = useCallback(() => {
  // ...
}, [dependencies]);

// Use useMemo for expensive computations
const categoryScores = useMemo(() => {
  return calculateScores(feedbackData);
}, [feedbackData]);
```

✅ **API Optimization:**
- Debounce rapid API calls (e.g., search)
- Implement request caching
- Use request batching when possible
- Monitor API response times in browser DevTools

✅ **Bundle Size:**
- Minimize third-party dependencies
- Use dynamic imports for large components
- Remove unused CSS and JavaScript
- Monitor with `npm run build`

---

### State Management Best Practices

✅ **Do:**
```javascript
// ✅ Good: Separate concerns
const [user, setUser] = useState(null);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);

// ✅ Good: Use useEffect for side effects
useEffect(() => {
  loadUserData();
}, [userId]); // Specify dependencies

// ✅ Good: Use useCallback for callbacks
const handleSubmit = useCallback(async (data) => {
  // ...
}, [dependencies]);
```

❌ **Don't:**
```javascript
// ❌ Bad: Storing all state in one object
const [appState, setAppState] = useState({
  user: null,
  isLoading: false,
  error: null,
  // ...
});

// ❌ Bad: Missing dependencies
useEffect(() => {
  loadData(); // What triggers this?
}); // No dependency array

// ❌ Bad: State in refs (won't trigger re-render)
const userRef = useRef(null);
```

---

### Error Handling Best Practices

✅ **Do:**
```javascript
// ✅ Good: Specific error messages
if (!role) {
  setError('Please select a role');
}

// ✅ Good: Try-catch with logging
try {
  const response = await generateQuestions(config);
} catch (error) {
  console.error('Question generation failed:', error);
  setError('Failed to generate questions. Try again.');
}

// ✅ Good: User-friendly error display
<div className="error-message">
  {error && <p>{error}</p>}
</div>
```

❌ **Don't:**
```javascript
// ❌ Bad: Silent failures
try {
  await generateQuestions();
} catch (error) {
  // No error handling
}

// ❌ Bad: Generic error messages
setError('Error');

// ❌ Bad: Exposing API details to users
setError(`Error from Gemini API: ${error.message}`);
```

---

### CSS Best Practices

✅ **Do:**
```css
/* ✅ Good: Use CSS variables for consistency */
:root {
  --color-primary: #7c3aed;
  --space-md: 1rem;
  --font-size-base: 1rem;
}

.component {
  color: var(--color-primary);
  padding: var(--space-md);
  font-size: var(--font-size-base);
}

/* ✅ Good: Mobile-first responsive design */
.component {
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .component {
    flex-direction: row;
  }
}

/* ✅ Good: Scoped class names */
.interview-page { }
.interview-page__wizard { }
.interview-page__wizard--active { }
```

❌ **Don't:**
```css
/* ❌ Bad: Hard-coded values */
.component {
  color: #7c3aed;
  padding: 1rem;
}

/* ❌ Bad: Global class names (conflicts) */
.button { }
.card { }

/* ❌ Bad: Inline styles (no reuse) */
<div style="color: #7c3aed; padding: 1rem;">
```

---

## 📊 Complete Feature Matrix

| Feature | Status | Browser Support | Desktop | Mobile | Offline |
|---------|--------|-----------------|---------|--------|---------|
| **Authentication** | ✅ Done | All | ✅ | ✅ | ⚠️ |
| **Interview Setup** | ✅ Done | All | ✅ | ✅ | ❌ |
| **Voice Input** | ✅ Done | Chrome, Edge, Safari | ✅ | ⚠️ Limited | ❌ |
| **Text-to-Speech** | ✅ Done | All | ✅ | ✅ | ⚠️ |
| **Proctoring** | ✅ Done | Chrome, Edge, Safari | ✅ | ❌ | ❌ |
| **Feedback** | ✅ Done | All | ✅ | ✅ | ⚠️ |
| **History** | ✅ Done | All | ✅ | ✅ | ✅ |
| **Export PDF** | 📋 Planned | All | ✅ | ⚠️ | ❌ |
| **Mobile App** | 📋 Planned | Mobile | ❌ | ✅ | Partial |
| **Multi-device Sync** | 📋 Planned | All | ✅ | ✅ | ⚠️ |
| **Team Features** | 📋 Planned | All | ✅ | ✅ | ❌ |

---

## 🎓 Learning Path for Developers

### 1. **Understanding the Codebase** (2-3 hours)
1. Read this README completely
2. Explore `src/app/page.js` (landing page)
3. Examine `src/components/AuthProvider.js` (auth flow)
4. Review `src/app/interview/page.js` (setup wizard)

### 2. **Understanding the Interview Flow** (3-4 hours)
1. Trace through `src/app/session/page.js` (live session)
2. Study `src/components/ProctorMonitor.js` (proctoring)
3. Review `src/components/WaveformVisualizer.js` (visualization)
4. Understand Web Speech API integration

### 3. **Understanding the API Integration** (2-3 hours)
1. Review `src/app/api/generate-questions/route.js`
2. Review `src/app/api/evaluate-transcript/route.js`
3. Understand prompt engineering for Gemini
4. Test APIs locally with postman/curl

### 4. **Understanding the Feedback System** (2-3 hours)
1. Study feedback generation prompt
2. Review `src/app/feedback/page.js` (display)
3. Understand scoring rubric
4. Review `src/components/CircularProgress.js` and `CategoryBar.js`

### 5. **Implementing a New Feature** (4-6 hours)
- Example: "Add export to PDF"
1. Design feature in README
2. Implement API endpoint
3. Add UI components
4. Integrate with existing flow
5. Test end-to-end

---

## 🔧 Debugging Tips

### Chrome DevTools

**Check Network Tab:**
- Monitor API calls to /api/generate-questions and /api/evaluate-transcript
- Check response payload and timing
- Look for network errors (4xx, 5xx)

**Check Console Tab:**
- Search for "error" or "warn" logs
- Review Speech Recognition errors
- Check Face Detection API availability

**Check Storage Tab:**
- Inspect localStorage for user/session data
- Verify correct data structure
- Check data size

### Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Mic not recording | Browser permission denied | Check chrome://settings/content/microphone |
| Transcription empty | Speech Recognition not available | Use Chrome/Edge/Safari |
| Face detection fails | Camera permission denied | Check browser camera permissions |
| API timeout | Gemini API overloaded | Reduce question count or retry later |
| localStorage full | Too many sessions stored | Clear history or implement cleanup |
| Session lost on reload | Browser storage cleared | Check localStorage in DevTools |

---

## 📚 References & Resources

### Official Documentation
- [Next.js 16 Docs](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [Google Gemini API Docs](https://ai.google.dev/docs)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Face Detection API](https://developer.mozilla.org/en-US/docs/Web/API/Face_Detection_API)

### Learning Resources
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript.info](https://javascript.info/)
- [React Patterns](https://react-patterns.com/)
- [CSS Tricks](https://css-tricks.com/)

### Related Technologies
- [Vercel Deployment](https://vercel.com/docs)
- [localStorage Guide](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Prompt Engineering](https://en.wikipedia.org/wiki/Prompt_engineering)

---

## 💡 Future Enhancement Ideas

### Phase 4 (Future)
- **Real-time Analytics Dashboard** — Track performance over time
- **Peer Practice Mode** — Interview with other users
- **AI Follow-up Questions** — Gemini generates contextual follow-ups
- **Video Recording** — Record video of yourself practicing
- **Interview Transcripts Search** — Full-text search across past sessions
- **Skill Assessments** — Test specific skills independently
- **Interview Replay** — Watch/listen to past interview playback

### Phase 5 (Long-term)
- **Mobile Native Apps** — iOS & Android apps
- **Desktop App** — Electron-based desktop application
- **Enterprise Features** — Team management, admin dashboards
- **Integrations** — LinkedIn, GitHub, job board integrations
- **ML-powered Improvements** — Personalized coaching recommendations
- **Multi-language Support** — Practice in multiple languages
- **Accessibility Enhancements** — WCAG 2.1 AA compliance

---

## 🤝 Community & Support

### Getting Help
1. **Check Documentation** — Search this README first
2. **Search Issues** — Look for similar GitHub issues
3. **Ask Community** — Use GitHub Discussions
4. **Report Bugs** — Create detailed issue with reproduction steps

### Contributing
- Fork the repository
- Create feature branch: `git checkout -b feature/your-feature`
- Commit changes: `git commit -am 'Add your feature'`
- Push to branch: `git push origin feature/your-feature`
- Create Pull Request with detailed description

### Code Review Standards
- Must pass ESLint checks
- Should have test coverage (future)
- Must update documentation
- Should handle error cases gracefully

---

## 📄 License & Attribution

**License:** Private/Proprietary  
**Maintainers:** [Your Name/Team]  
**Founded:** 2026  
**Last Updated:** May 2026  
**Version:** 0.1.0

### Technologies Used
- Next.js (Vercel)
- React (Facebook)
- Google Gemini API (Google)
- Web Speech API (W3C)
- Face Detection API (W3C)

---

