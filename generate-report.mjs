import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType } from 'docx';
import fs from 'fs';

function heading(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({ heading: level, spacing: { before: 400, after: 200 }, children: [new TextRun({ text, bold: true, size: level === HeadingLevel.HEADING_1 ? 32 : level === HeadingLevel.HEADING_2 ? 28 : 24, font: 'Calibri' })] });
}

function para(text, opts = {}) {
  return new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 120 }, children: [new TextRun({ text, size: 24, font: 'Calibri', ...opts })] });
}

function bold(text) { return new TextRun({ text, bold: true, size: 24, font: 'Calibri' }); }
function normal(text) { return new TextRun({ text, size: 24, font: 'Calibri' }); }

function bullet(text) {
  return new Paragraph({ bullet: { level: 0 }, spacing: { after: 60 }, children: [normal(text)] });
}

function mixedPara(runs) {
  return new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 120 }, children: runs });
}

function makeTable(headers, rows) {
  const borderStyle = { style: BorderStyle.SINGLE, size: 1, color: '333333' };
  const borders = { top: borderStyle, bottom: borderStyle, left: borderStyle, right: borderStyle };
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: headers.map(h => new TableCell({
          borders, shading: { fill: '0f3460' },
          children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: 'FFFFFF', size: 22, font: 'Calibri' })] })]
        }))
      }),
      ...rows.map(row => new TableRow({
        children: row.map(cell => new TableCell({
          borders,
          children: [new Paragraph({ children: [new TextRun({ text: cell, size: 22, font: 'Calibri' })] })]
        }))
      }))
    ]
  });
}

function emptyLine() { return new Paragraph({ spacing: { after: 200 }, children: [] }); }

const doc = new Document({
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children: [
      // ===== TITLE PAGE =====
      emptyLine(), emptyLine(), emptyLine(), emptyLine(),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: 'MINI PROJECT REPORT', bold: true, size: 44, font: 'Calibri', color: '1a1a2e' })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: 'VoxPrep', bold: true, size: 52, font: 'Calibri', color: '0f3460' })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 400 }, children: [new TextRun({ text: 'AI-Powered Interview Practice Platform', size: 28, font: 'Calibri', italics: true, color: '333333' })] }),
      emptyLine(),
      makeTable(['Field', 'Details'], [
        ['Project Title', 'VoxPrep – AI Interview Practice Platform'],
        ['Technology', 'Next.js, React, Google Gemini AI'],
        ['Language', 'JavaScript (ES6+)'],
        ['Category', 'Web Application (AI/ML Integration)'],
        ['Year', '2025-26'],
      ]),
      emptyLine(), emptyLine(), emptyLine(), emptyLine(),

      // ===== 1. ABSTRACT =====
      heading('1. ABSTRACT', HeadingLevel.HEADING_1),
      para('VoxPrep is an AI-powered interview practice platform that simulates realistic job interviews through voice-based interaction. The platform leverages Google\'s Gemini AI to generate role-specific interview questions and evaluate candidate responses using a strict 80/20 scoring rubric (80% correctness, 20% delivery). It features real-time speech recognition, text-to-speech AI interviewer, webcam-based proctoring with face detection, and a comprehensive feedback system with per-question analysis. Built with Next.js and React, VoxPrep provides a complete end-to-end interview simulation experience with user authentication, session history tracking, and performance analytics.'),

      // ===== 2. INTRODUCTION =====
      heading('2. INTRODUCTION', HeadingLevel.HEADING_1),
      para('Job interviews are one of the most critical stages in the hiring process, yet many candidates lack access to realistic practice environments. Traditional methods such as mock interviews with peers or reading Q&A lists fail to simulate the pressure and dynamics of a real interview. VoxPrep addresses this gap by creating an intelligent, voice-driven interview simulator that adapts to each candidate\'s target role, experience level, and technology stack.'),
      para('The platform acts as a virtual interviewer — it speaks questions aloud, listens to the candidate\'s verbal responses, provides natural conversational cues, and monitors the session through webcam-based proctoring. After the interview, the AI evaluates each answer against ideal responses and provides detailed, actionable feedback.'),

      heading('2.1 Problem Statement', HeadingLevel.HEADING_2),
      para('Candidates preparing for technical and behavioral interviews lack access to realistic, AI-driven practice tools that can evaluate both the correctness of their answers and the quality of their delivery in real-time.'),

      heading('2.2 Objectives', HeadingLevel.HEADING_2),
      bullet('To develop an AI-powered platform that generates role-specific interview questions dynamically'),
      bullet('To implement real-time voice-based interaction using Web Speech API'),
      bullet('To integrate webcam-based proctoring for session integrity monitoring'),
      bullet('To provide detailed AI-generated feedback with an 80/20 scoring rubric'),
      bullet('To enable users to track their performance history and improvement over time'),

      // ===== 3. LITERATURE SURVEY =====
      heading('3. LITERATURE SURVEY', HeadingLevel.HEADING_1),
      mixedPara([bold('Existing Systems: '), normal('Platforms like Pramp, Interviewing.io, and LeetCode offer interview preparation but primarily focus on text-based coding challenges or require human interviewers for mock sessions. These solutions lack real-time voice interaction, automated proctoring, and AI-driven answer evaluation.')]),
      mixedPara([bold('Proposed System Advantages:')]),
      bullet('Fully automated — no human interviewer needed'),
      bullet('Voice-based interaction simulating real interview dynamics'),
      bullet('AI-generated questions tailored to specific roles and tech stacks'),
      bullet('Real-time proctoring with face detection and tab-switch monitoring'),
      bullet('Detailed per-question feedback with correctness verification against ideal answers'),

      // ===== 4. SYSTEM REQUIREMENTS =====
      heading('4. SYSTEM REQUIREMENTS', HeadingLevel.HEADING_1),
      heading('4.1 Hardware Requirements', HeadingLevel.HEADING_2),
      makeTable(['Component', 'Requirement'], [
        ['Processor', 'Intel i3 or equivalent (minimum)'],
        ['RAM', '4 GB (minimum), 8 GB (recommended)'],
        ['Storage', '500 MB free disk space'],
        ['Webcam', 'Required for proctoring'],
        ['Microphone', 'Required for voice interaction'],
        ['Speakers', 'Required for AI interviewer audio'],
      ]),
      heading('4.2 Software Requirements', HeadingLevel.HEADING_2),
      makeTable(['Software', 'Version'], [
        ['Node.js', 'v18.0 or higher'],
        ['Next.js', 'v16.2.3'],
        ['React', 'v19.2.4'],
        ['Browser', 'Google Chrome or Microsoft Edge (latest)'],
        ['Operating System', 'Windows 10/11, macOS, or Linux'],
        ['Google Gemini API Key', 'Required for AI features'],
      ]),

      // ===== 5. SYSTEM ARCHITECTURE =====
      heading('5. SYSTEM ARCHITECTURE', HeadingLevel.HEADING_1),
      heading('5.1 Architecture Overview', HeadingLevel.HEADING_2),
      para('VoxPrep follows a client-server architecture built on Next.js App Router. The frontend handles UI rendering, voice I/O, and webcam proctoring. The backend (Next.js API Routes) communicates with Google Gemini AI for question generation and answer evaluation.'),
      para('CLIENT (Browser): React UI Components + Web Speech API (STT/TTS) + FaceDetector API (Proctor) + localStorage (Auth + History)'),
      para('SERVER (Next.js API Routes): /api/generate-questions + /api/evaluate-transcript'),
      para('EXTERNAL: Google Gemini AI (gemini-2.0-flash) via HTTPS'),

      heading('5.2 Technology Stack', HeadingLevel.HEADING_2),
      makeTable(['Layer', 'Technology', 'Purpose'], [
        ['Frontend Framework', 'Next.js 16 (App Router)', 'Server-side rendering, routing, API routes'],
        ['UI Library', 'React 19', 'Component-based user interface'],
        ['Styling', 'Vanilla CSS', 'Dark theme with glassmorphism effects'],
        ['AI Engine', 'Google Gemini 2.0 Flash', 'Question generation and answer evaluation'],
        ['Voice Input', 'Web Speech Recognition API', 'Real-time speech-to-text'],
        ['Voice Output', 'Web Speech Synthesis API', 'Text-to-speech for AI interviewer'],
        ['Proctoring', 'Chrome FaceDetector API', 'Face detection and monitoring'],
        ['Authentication', 'localStorage + SHA-256', 'Client-side user management'],
        ['Data Storage', 'localStorage / sessionStorage', 'Session data and interview history'],
      ]),

      // ===== 6. SYSTEM DESIGN =====
      heading('6. SYSTEM DESIGN', HeadingLevel.HEADING_1),
      heading('6.1 Module Description', HeadingLevel.HEADING_2),

      mixedPara([bold('Module 1: User Authentication — '), normal('Handles user registration and login using localStorage. Passwords are hashed using SHA-256 via the Web Crypto API. Sessions are managed through JSON tokens stored in localStorage. Protected routes redirect unauthenticated users to the login page.')]),

      mixedPara([bold('Module 2: Interview Configuration — '), normal('A multi-step wizard where users configure their interview session by selecting target role, experience level (Entry to Principal), interview type (Behavioral/Technical/Mixed), relevant tech stack, and number of questions (3-10).')]),

      mixedPara([bold('Module 3: Question Generation — '), normal('An API route that sends the interview configuration to Google Gemini AI. The AI generates role-specific questions with categories, difficulty levels, key points, and ideal answer hints. A fallback mock question pool is available when no API key is configured.')]),

      mixedPara([bold('Module 4: Live Interview Session — '), normal('The core module featuring a real-time AI interviewer that speaks questions via text-to-speech, captures user responses through speech recognition, provides natural backchannel cues ("Mhm...", "Go on..."), displays a live transcript, and shows a progress tracker.')]),

      mixedPara([bold('Module 5: AI Proctoring System — '), normal('Monitors interview integrity using the Chrome FaceDetector API to detect no face, multiple faces, and face turned away. Also tracks tab switches and window focus loss. Violations are logged with timestamps and reported in the feedback.')]),

      mixedPara([bold('Module 6: Feedback and Evaluation — '), normal('After the interview, the transcript is sent to Gemini AI for evaluation using an 80/20 rubric (80% correctness, 20% delivery). Provides overall score, category-wise breakdown, per-question feedback with key points covered/missed, ideal answers, and factual error detection.')]),

      mixedPara([bold('Module 7: History Dashboard — '), normal('Displays all past interview sessions with scores, date/time, role, and type. Shows aggregate statistics including total interviews, average score, best score, and day streak.')]),

      heading('6.2 Data Flow', HeadingLevel.HEADING_2),
      para('User Signs Up/Logs In → Configures Interview (Role, Level, Type, Stack, Count) → POST /api/generate-questions → Gemini AI returns Questions JSON → Live Session Starts (AI Speaks, User Answers, Proctoring Monitors) → POST /api/evaluate-transcript → Gemini AI returns Feedback JSON → Feedback Dashboard → Saved to History (localStorage per user)'),

      // ===== 7. IMPLEMENTATION =====
      heading('7. IMPLEMENTATION', HeadingLevel.HEADING_1),
      heading('7.1 Project Structure', HeadingLevel.HEADING_2),
      para('src/app/page.js — Landing page'),
      para('src/app/layout.js — Root layout with AuthProvider'),
      para('src/app/globals.css — Global design system'),
      para('src/app/login/page.js — Login page'),
      para('src/app/signup/page.js — Signup page'),
      para('src/app/interview/page.js — Interview setup wizard'),
      para('src/app/session/page.js — Live interview session'),
      para('src/app/feedback/page.js — AI feedback dashboard'),
      para('src/app/history/page.js — Interview history'),
      para('src/app/api/generate-questions/route.js — Question generation API'),
      para('src/app/api/evaluate-transcript/route.js — Transcript evaluation API'),
      para('src/components/AuthProvider.js — Authentication context'),
      para('src/components/ProtectedRoute.js — Route guard'),
      para('src/components/Navbar.js — Navigation bar'),
      para('src/components/ProctorMonitor.js — Proctoring system'),
      para('src/components/WaveformVisualizer.js — Audio waveform animation'),
      para('src/components/CircularProgress.js — Score display component'),
      para('src/components/CategoryBar.js — Category score bars'),

      heading('7.2 Key Implementation Details', HeadingLevel.HEADING_2),
      mixedPara([bold('AI Question Generation: '), normal('The system sends a detailed prompt to Gemini 2.0 Flash specifying the role, experience level, interview type, and tech stack. The AI returns a structured JSON array containing question text, category, difficulty, key points, and ideal answer hints.')]),
      mixedPara([bold('Speech Recognition: '), normal('Uses the Web Speech Recognition API with continuous mode and interim results. Includes retry logic with exponential backoff (max 3 retries) to prevent infinite restart loops that could crash the browser tab.')]),
      mixedPara([bold('AI Evaluation Rubric: '), normal('The evaluation prompt enforces strict scoring rules — empty answers score 0, vague answers are capped at 20/80 correctness, and off-topic answers are capped at 10/80. The system cross-references candidate answers against key points and ideal answer references.')]),
      mixedPara([bold('Proctoring: '), normal('The FaceDetector API runs every 3 seconds on a downscaled canvas (160x120) to minimize CPU usage. A 5-second grace period prevents false positives. A fallback brightness analysis mode works on browsers without FaceDetector support.')]),

      // ===== 8. SCREENSHOTS =====
      heading('8. SCREENSHOTS', HeadingLevel.HEADING_1),
      para('[Insert screenshots of: Landing Page, Interview Setup Wizard, Live Session, Feedback Dashboard, History Page, Login/Signup pages]', { italics: true }),

      // ===== 9. TESTING =====
      heading('9. TESTING', HeadingLevel.HEADING_1),
      makeTable(['Test Case', 'Input', 'Expected Output', 'Status'], [
        ['User Registration', 'Valid name, email, password', 'Account created, redirected', 'Pass'],
        ['Duplicate Email', 'Already registered email', 'Error: Account exists', 'Pass'],
        ['Wrong Password Login', 'Valid email, wrong password', 'Error: Incorrect password', 'Pass'],
        ['Question Generation', 'Role: Frontend Eng, 5 Qs', '5 relevant questions returned', 'Pass'],
        ['Speech Recognition', 'Verbal answer via mic', 'Text in live transcript', 'Pass'],
        ['Proctor - No Face', 'Cover webcam 5+ seconds', 'Violation logged', 'Pass'],
        ['Proctor - Tab Switch', 'Switch browser tab', 'Tab switch violation logged', 'Pass'],
        ['Feedback Generation', 'Complete interview', 'Detailed scoring returned', 'Pass'],
        ['History Storage', 'Complete a session', 'Session saved in history', 'Pass'],
        ['Protected Route', 'Visit /interview no login', 'Redirected to login', 'Pass'],
      ]),

      // ===== 10. ADVANTAGES AND LIMITATIONS =====
      heading('10. ADVANTAGES AND LIMITATIONS', HeadingLevel.HEADING_1),
      heading('10.1 Advantages', HeadingLevel.HEADING_2),
      bullet('Fully automated interview simulation — available 24/7 without human involvement'),
      bullet('Voice-based interaction creates a realistic interview experience'),
      bullet('AI-generated questions adapt to any role, level, and technology stack'),
      bullet('Strict 80/20 evaluation rubric ensures honest, actionable feedback'),
      bullet('Real-time proctoring promotes ethical practice habits'),
      bullet('Performance history helps track improvement over time'),
      bullet('No server-side database needed — runs entirely on client-side storage'),
      bullet('Modern, responsive dark-themed UI with glassmorphism design'),

      heading('10.2 Limitations', HeadingLevel.HEADING_2),
      bullet('Requires Google Chrome or Edge for full speech and face detection support'),
      bullet('Speech recognition accuracy depends on microphone quality and accent'),
      bullet('localStorage-based auth is not production-grade secure'),
      bullet('Requires internet connection for AI-powered features (Gemini API)'),
      bullet('FaceDetector API is only available in Chromium-based browsers'),
      bullet('Data is stored locally and not synced across devices'),

      // ===== 11. FUTURE ENHANCEMENTS =====
      heading('11. FUTURE ENHANCEMENTS', HeadingLevel.HEADING_1),
      bullet('Server-side database (PostgreSQL/MongoDB) for persistent cross-device storage'),
      bullet('OAuth-based authentication (Google, GitHub login)'),
      bullet('Video recording of interview sessions for self-review'),
      bullet('Multi-language support for non-English interviews'),
      bullet('AI-powered body language analysis using pose estimation'),
      bullet('Company-specific interview question banks (Google, Amazon, Microsoft)'),
      bullet('Peer-to-peer mock interview mode with real users'),
      bullet('Mobile application using React Native'),

      // ===== 12. CONCLUSION =====
      heading('12. CONCLUSION', HeadingLevel.HEADING_1),
      para('VoxPrep successfully demonstrates how modern AI and web technologies can be combined to create a realistic, accessible interview practice platform. By integrating Google Gemini AI for intelligent question generation and answer evaluation, Web Speech API for natural voice interaction, and FaceDetector API for session proctoring, the platform provides an end-to-end interview simulation experience. The strict 80/20 scoring rubric ensures that users receive honest, data-driven feedback that helps them identify specific areas for improvement. The project showcases practical applications of AI in education technology and has significant potential for further development into a full-scale career preparation platform.'),

      // ===== 13. REFERENCES =====
      heading('13. REFERENCES', HeadingLevel.HEADING_1),
      para('1. Next.js Documentation — https://nextjs.org/docs'),
      para('2. React Documentation — https://react.dev'),
      para('3. Google Gemini AI API — https://ai.google.dev/docs'),
      para('4. Web Speech API (MDN) — https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API'),
      para('5. FaceDetector API (MDN) — https://developer.mozilla.org/en-US/docs/Web/API/FaceDetector'),
      para('6. Web Crypto API (MDN) — https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto'),
      para('7. JavaScript ES6+ Features — https://developer.mozilla.org/en-US/docs/Web/JavaScript'),
    ]
  }]
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync('C:\\project 3.0\\VoxPrep_Mini_Project_Report.docx', buffer);
console.log('✅ Word file saved: C:\\project 3.0\\VoxPrep_Mini_Project_Report.docx');
