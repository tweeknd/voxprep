# VoxPrep — AI-Powered Interview Practice

Practice for real-world interviews with a lifelike AI voice agent. Generate custom questions, converse in real-time, and get comprehensive analytical feedback.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **AI:** Google Gemini 2.0 Flash
- **Voice:** Web Speech API (SpeechRecognition + SpeechSynthesis)
- **Proctoring:** FaceDetector API
- **Auth:** Client-side localStorage (no backend DB required)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your [Google Gemini API key](https://ai.google.dev/):

```
GEMINI_API_KEY=your_key_here
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/voxprep&env=GEMINI_API_KEY&envDescription=Google%20Gemini%20API%20key%20for%20AI%20features&envLink=https://ai.google.dev/)

### Manual Deployment

1. **Push to GitHub** — Make sure your code is in a GitHub repository.

2. **Import on Vercel** — Go to [vercel.com/new](https://vercel.com/new) and import your repository.

3. **Set Environment Variables** — In your Vercel project settings, add:

   | Variable | Value | Required |
   |---|---|---|
   | `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

4. **Deploy** — Vercel will auto-detect Next.js and build your project.

### Important Notes

- **API Timeouts:** The API routes are configured with extended timeouts (`maxDuration`) for Gemini API calls. The free Vercel Hobby plan supports up to 60s function execution.
- **Environment Variables:** `GEMINI_API_KEY` is server-side only (no `NEXT_PUBLIC_` prefix) — it's never exposed to the browser.
- **No Database Required:** Auth and history use `localStorage`, so there are no database setup steps.
- **Browser Requirements:** Voice features require Chrome or Edge (Web Speech API). Camera proctoring requires HTTPS (which Vercel provides automatically).

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate-questions/   # AI question generation endpoint
│   │   └── evaluate-transcript/  # AI interview evaluation endpoint
│   ├── feedback/                 # Feedback & scoring page
│   ├── history/                  # Interview history dashboard
│   ├── interview/                # Interview setup wizard
│   ├── login/                    # Login page
│   ├── session/                  # Live interview session
│   ├── signup/                   # Signup page
│   ├── globals.css               # Global styles & design tokens
│   ├── layout.js                 # Root layout
│   └── page.js                   # Landing page
└── components/
    ├── AuthProvider.js            # Client-side auth context
    ├── CategoryBar.js             # Score category bar chart
    ├── CircularProgress.js        # Circular score display
    ├── Navbar.js                  # Navigation bar
    ├── ProctorMonitor.js          # Webcam proctoring monitor
    ├── ProtectedRoute.js          # Auth route guard
    └── WaveformVisualizer.js      # Audio waveform animation
```

## License

Private project.
