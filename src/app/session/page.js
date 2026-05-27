'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import WaveformVisualizer from '@/components/WaveformVisualizer';
import ProctorMonitor from '@/components/ProctorMonitor';
import ProtectedRoute from '@/components/ProtectedRoute';
import './session.css';

const BACKCHANNEL_PHRASES = ['Mhm...', 'I see...', 'Go on...', 'Right...', 'Interesting...', 'Yeah...', 'Okay...'];
const MAX_RECOGNITION_RETRIES = 3; // Prevent infinite restart loops

function SessionContent() {
  const router = useRouter();
  const [sessionData, setSessionData] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [phase, setPhase] = useState('loading');
  const [transcript, setTranscript] = useState([]);
  const [liveText, setLiveText] = useState('');
  const [aiMessage, setAiMessage] = useState('');
  const [micActive, setMicActive] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [micError, setMicError] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [proctorStatus, setProctorStatus] = useState('ok');
  const proctorDataRef = useRef({ violations: [], counts: {} });

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const backchannelTimerRef = useRef(null);
  const hasStartedRef = useRef(false);
  const isListeningRef = useRef(false);
  const liveTextRef = useRef('');
  const transcriptRef = useRef([]);
  const videoRef = useRef(null);
  const cameraStreamRef = useRef(null);
  const recognitionRetryCountRef = useRef(0); // Track retries to prevent infinite loops

  // Keep refs in sync
  useEffect(() => { liveTextRef.current = liveText; }, [liveText]);
  useEffect(() => { transcriptRef.current = transcript; }, [transcript]);

  // Global error handler to prevent tab crashes
  useEffect(() => {
    const handleError = (event) => {
      console.log('Global error caught (prevented crash):', event.message);
      event.preventDefault();
    };
    const handleRejection = (event) => {
      console.log('Unhandled promise rejection caught:', event.reason);
      event.preventDefault();
    };
    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleRejection);
    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);

  // Load session data
  useEffect(() => {
    const raw = sessionStorage.getItem('voxprep_session');
    if (!raw) {
      router.push('/interview');
      return;
    }
    try {
      setSessionData(JSON.parse(raw));
    } catch (e) {
      console.log('Failed to parse session data:', e);
      router.push('/interview');
    }
  }, [router]);

  // Start webcam — wrapped in extra safety
  useEffect(() => {
    if (!sessionData) return;

    let cancelled = false;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 320 }, height: { ideal: 240 }, facingMode: 'user' },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach(t => t.stop());
          return;
        }
        cameraStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setCameraActive(true);
      } catch (err) {
        console.log('Camera access denied or unavailable:', err.message);
        setCameraActive(false);
      }
    };

    startCamera();

    return () => {
      cancelled = true;
      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach(t => t.stop());
      }
    };
  }, [sessionData]);

  // Timer
  useEffect(() => {
    if (phase !== 'loading' && phase !== 'finished') {
      timerRef.current = setInterval(() => setElapsedTime(t => t + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [phase]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  // Text-to-Speech — with try-catch protection
  const speak = useCallback((text) => {
    return new Promise((resolve) => {
      try {
        if (!('speechSynthesis' in window)) {
          resolve();
          return;
        }
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        utterance.volume = 1;

        try {
          const voices = window.speechSynthesis.getVoices();
          const preferred = voices.find(v =>
            v.name.includes('Google') || v.name.includes('Microsoft') || v.name.includes('Samantha')
          );
          if (preferred) utterance.voice = preferred;
        } catch (e) {
          // Voice selection failed — use default
        }

        // Safety timeout: if speech hangs for >30s, resolve anyway
        const safetyTimeout = setTimeout(() => {
          try { window.speechSynthesis.cancel(); } catch (e) {}
          resolve();
        }, 30000);

        utterance.onend = () => {
          clearTimeout(safetyTimeout);
          resolve();
        };
        utterance.onerror = (e) => {
          clearTimeout(safetyTimeout);
          console.log('Speech synthesis error:', e.error);
          resolve();
        };
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.log('Speech synthesis crashed:', e);
        resolve();
      }
    });
  }, []);

  // Backchannel
  const doBackchannel = useCallback(async () => {
    try {
      const phrase = BACKCHANNEL_PHRASES[Math.floor(Math.random() * BACKCHANNEL_PHRASES.length)];
      setTranscript(prev => [...prev, { speaker: 'ai', text: phrase, time: Date.now(), type: 'backchannel' }]);
      setAiMessage(phrase);
      await speak(phrase);
      setAiMessage('');
    } catch (e) {
      console.log('Backchannel error:', e);
    }
  }, [speak]);

  // Request mic permission explicitly
  const requestMicPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(t => t.stop());
      setMicError(null);
      return true;
    } catch (err) {
      console.log('Mic permission denied:', err.message);
      setMicError('not-allowed');
      return false;
    }
  }, []);

  // Speech Recognition — with retry limits to prevent infinite loops
  const startListening = useCallback(async () => {
    // CRITICAL: Check retry count to prevent infinite recursion crash
    if (recognitionRetryCountRef.current >= MAX_RECOGNITION_RETRIES) {
      console.log('Max recognition retries reached. Stopping auto-restart.');
      setMicError('not-allowed');
      setMicActive(false);
      isListeningRef.current = false;
      setPhase('listening'); // Still allow the interview to continue
      return;
    }

    if (recognitionRef.current) {
      try { recognitionRef.current.abort(); } catch(e) {}
      recognitionRef.current = null;
    }

    const SpeechRecognitionAPI = typeof window !== 'undefined'
      ? (window.SpeechRecognition || window.webkitSpeechRecognition)
      : null;

    if (!SpeechRecognitionAPI) {
      setMicError('not-supported');
      setPhase('listening');
      return;
    }

    // Request mic permission first
    const hasPermission = await requestMicPermission();
    if (!hasPermission) {
      setPhase('listening');
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      recognition.maxAlternatives = 1;

      let accumulatedFinal = '';

      recognition.onstart = () => {
        isListeningRef.current = true;
        setMicActive(true);
        setMicError(null);
        recognitionRetryCountRef.current = 0; // Reset retry count on successful start
      };

      recognition.onresult = (event) => {
        try {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const t = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              accumulatedFinal += t + ' ';
              clearTimeout(backchannelTimerRef.current);
              backchannelTimerRef.current = setTimeout(() => {
                if (isListeningRef.current && Math.random() > 0.5) {
                  doBackchannel();
                }
              }, 5000 + Math.random() * 3000);
            } else {
              interim = t;
            }
          }
          setLiveText(accumulatedFinal + interim);
        } catch (e) {
          console.log('Result processing error:', e);
        }
      };

      recognition.onerror = (event) => {
        console.log('Speech recognition error:', event.error);

        if (event.error === 'not-allowed') {
          setMicError('not-allowed');
          setMicActive(false);
          isListeningRef.current = false;
        } else if (event.error === 'aborted') {
          // Intentional stop — do nothing
        } else if (event.error === 'no-speech' || event.error === 'audio-capture' || event.error === 'network') {
          // These are recoverable but DON'T restart here
          // Let onend handle the restart with retry counting
        }
        // DO NOT try to restart from onerror — let onend handle it
      };

      recognition.onend = () => {
        if (isListeningRef.current) {
          recognitionRetryCountRef.current += 1;

          if (recognitionRetryCountRef.current >= MAX_RECOGNITION_RETRIES) {
            console.log('Recognition retry limit reached. Mic will stop auto-restarting.');
            setMicActive(false);
            setMicError('not-allowed');
            return;
          }

          // Restart with increasing delay to prevent tight loop
          const delay = 500 + (recognitionRetryCountRef.current * 500);
          setTimeout(() => {
            if (isListeningRef.current && recognitionRef.current === recognition) {
              try {
                recognition.start();
              } catch(e) {
                console.log('Recognition restart failed:', e.message);
                setMicActive(false);
                // DO NOT call startListening() recursively — this was the crash cause
              }
            }
          }, delay);
        } else {
          setMicActive(false);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
      setPhase('listening');
    } catch(e) {
      console.log('Failed to create/start SpeechRecognition:', e);
      setMicError('not-allowed');
      setPhase('listening');
    }
  }, [doBackchannel, requestMicPermission]);

  // Retry mic after permission grant
  const handleRetryMic = useCallback(async () => {
    setMicError(null);
    recognitionRetryCountRef.current = 0; // Reset retry count
    startListening();
  }, [startListening]);

  const stopListening = useCallback(() => {
    isListeningRef.current = false;
    clearTimeout(backchannelTimerRef.current);

    if (recognitionRef.current) {
      try { recognitionRef.current.abort(); } catch(e) {}
      recognitionRef.current = null;
    }
    setMicActive(false);

    const currentText = liveTextRef.current;
    if (currentText.trim()) {
      setTranscript(prev => [...prev, { speaker: 'user', text: currentText.trim(), time: Date.now() }]);
    }
    setLiveText('');
  }, []);

  // Ask a question
  const askQuestion = useCallback(async (index) => {
    if (!sessionData || index >= sessionData.questions.length) return;

    try {
      const q = sessionData.questions[index];
      const questionText = q.text || q;
      setPhase('speaking');
      setAiMessage(questionText);

      setTranscript(prev => [...prev, {
        speaker: 'ai',
        text: questionText,
        time: Date.now(),
        type: 'question',
        questionIndex: index,
      }]);

      await speak(questionText);
      setAiMessage('');
      recognitionRetryCountRef.current = 0; // Reset retries for each new question
      startListening();
    } catch (e) {
      console.log('askQuestion error:', e);
      setPhase('listening');
    }
  }, [sessionData, speak, startListening]);

  // Start interview
  useEffect(() => {
    if (sessionData && !hasStartedRef.current) {
      hasStartedRef.current = true;

      let interviewStarted = false;
      const startInterview = () => {
        if (interviewStarted) return; // Prevent calling askQuestion(0) twice
        interviewStarted = true;
        setTimeout(() => askQuestion(0), 1000); // Give browser time to settle
      };

      try {
        if ('speechSynthesis' in window) {
          const voices = window.speechSynthesis.getVoices();
          if (voices.length > 0) {
            startInterview();
          } else {
            // Wait for voices to load, with a fallback timeout
            const voiceTimeout = setTimeout(startInterview, 3000);
            window.speechSynthesis.onvoiceschanged = () => {
              clearTimeout(voiceTimeout);
              startInterview();
            };
          }
        } else {
          startInterview();
        }
      } catch (e) {
        console.log('Interview start error:', e);
        startInterview(); // Start anyway
      }
    }
  }, [sessionData, askQuestion]);

  // Next question
  const handleNext = useCallback(() => {
    stopListening();
    const nextIndex = currentQ + 1;
    if (nextIndex >= sessionData.questions.length) {
      setPhase('finished');
    } else {
      setCurrentQ(nextIndex);
      setTimeout(() => askQuestion(nextIndex), 800);
    }
  }, [currentQ, sessionData, stopListening, askQuestion]);

  // Finish interview
  const handleFinish = useCallback(() => {
    try {
      const currentLiveText = liveTextRef.current;
      const currentTranscript = transcriptRef.current;

      isListeningRef.current = false;
      clearTimeout(backchannelTimerRef.current);

      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch(e) {}
        recognitionRef.current = null;
      }
      setMicActive(false);

      try { window.speechSynthesis?.cancel(); } catch(e) {}

      // Stop camera
      if (cameraStreamRef.current) {
        try { cameraStreamRef.current.getTracks().forEach(t => t.stop()); } catch(e) {}
      }

      setPhase('finished');

      const finalTranscript = currentLiveText.trim()
        ? [...currentTranscript, { speaker: 'user', text: currentLiveText.trim(), time: Date.now() }]
        : currentTranscript;

      const feedbackRequest = {
        config: sessionData.config,
        questions: sessionData.questions,
        transcript: finalTranscript,
        proctoring: {
          violations: proctorDataRef.current.violations,
          counts: proctorDataRef.current.counts,
          totalFlags: Object.values(proctorDataRef.current.counts).reduce((a, b) => a + b, 0),
        },
      };
      sessionStorage.setItem('voxprep_feedback_request', JSON.stringify(feedbackRequest));
      router.push('/feedback');
    } catch (e) {
      console.log('Finish error:', e);
      router.push('/feedback');
    }
  }, [sessionData, router]);

  if (!sessionData) {
    return (
      <div className="session-loading">
        <div className="spinner-lg" />
        <p>Loading your interview...</p>
      </div>
    );
  }

  const totalQuestions = sessionData.questions.length;
  const isLastQuestion = currentQ >= totalQuestions - 1;

  return (
    <div className="session-page">
      {/* Mic Permission Banner */}
      {micError && (
        <div className="mic-error-banner">
          <div className="mic-error-content">
            {micError === 'not-allowed' ? (
              <>
                <span className="mic-error-icon">🎤</span>
                <div className="mic-error-text">
                  <strong>Microphone access required</strong>
                  <p>Please allow microphone access in your browser to use voice. Click the lock icon in the address bar → Allow microphone.</p>
                </div>
                <button className="btn btn-sm btn-primary" onClick={handleRetryMic}>
                  🔄 Retry
                </button>
              </>
            ) : (
              <>
                <span className="mic-error-icon">⚠️</span>
                <div className="mic-error-text">
                  <strong>Speech Recognition not supported</strong>
                  <p>Please use Chrome or Edge for voice features.</p>
                </div>
              </>
            )}
            <button className="mic-error-close" onClick={() => setMicError(null)}>✕</button>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="session-topbar">
        <div className="topbar-left">
          <span className="topbar-role">{sessionData.config.role}</span>
          <span className="topbar-sep">·</span>
          <span className="topbar-type">{sessionData.config.interviewType}</span>
        </div>
        <div className="topbar-center">
          <span className="topbar-timer">{formatTime(elapsedTime)}</span>
        </div>
        <div className="topbar-right">
          <span className="topbar-progress">Q{currentQ + 1} / {totalQuestions}</span>
        </div>
      </div>

      <div className="session-layout">
        {/* Left: AI Interviewer */}
        <div className="session-left">
          <div className="ai-interviewer">
            <div className={`ai-avatar-wrap ${phase === 'speaking' ? 'speaking' : ''}`}>
              <div className="ai-avatar">
                <span>🤖</span>
              </div>
              {phase === 'speaking' && (
                <>
                  <div className="ai-pulse-ring ring-1" />
                  <div className="ai-pulse-ring ring-2" />
                  <div className="ai-pulse-ring ring-3" />
                </>
              )}
            </div>
            <span className="ai-name">VoxPrep Interviewer</span>
            <span className={`ai-status ${phase}`}>
              {phase === 'speaking' ? '🔊 Speaking...' :
               phase === 'listening' ? '👂 Listening...' :
               phase === 'finished' ? '✅ Interview Complete' :
               '⏳ Preparing...'}
            </span>

            <div className="ai-waveform">
              <WaveformVisualizer
                isActive={phase === 'speaking'}
                color="#7c3aed"
                height={50}
                barCount={30}
              />
            </div>

            {aiMessage && (
              <div className="ai-current-question glass-card">
                <p>{aiMessage}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Transcript + Camera */}
        <div className="session-right">
          {/* Webcam Feed */}
          <div className={`webcam-container ${cameraActive ? 'active' : ''}`}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="webcam-video"
            />
            {!cameraActive && (
              <div className="webcam-placeholder">
                <span className="webcam-placeholder-icon">📷</span>
                <span>Camera off</span>
              </div>
            )}
            <div className="webcam-overlay">
              <span className={`webcam-rec ${phase === 'listening' ? 'recording' : ''}`}>
                {phase === 'listening' ? '● REC' : '○ STANDBY'}
              </span>
            </div>
            {/* Proctor status badge on video */}
            <div className={`proctor-overlay-badge ${proctorStatus}`}>
              {proctorStatus === 'ok' ? '🛡️ Proctored' : proctorStatus === 'warn' ? '⚠️ Warning' : '🚨 Alert'}
            </div>
          </div>

          {/* Proctor Monitor */}
          <ProctorMonitor
            videoRef={videoRef}
            isActive={phase !== 'loading' && phase !== 'finished'}
            onViolationsUpdate={(violations, counts) => {
              proctorDataRef.current = { violations, counts };
              const total = Object.values(counts).reduce((a, b) => a + b, 0);
              setProctorStatus(total === 0 ? 'ok' : total <= 3 ? 'warn' : 'alert');
            }}
          />

          {/* Transcript */}
          <div className="transcript-panel glass-card">
            <div className="transcript-header">
              <h3>Live Transcript</h3>
              <span className="transcript-count">{transcript.length} messages</span>
            </div>
            <div className="transcript-body">
              {transcript.map((msg, i) => (
                <div key={i} className={`transcript-msg ${msg.speaker}`}>
                  <div className="msg-avatar">
                    {msg.speaker === 'ai' ? '🤖' : '👤'}
                  </div>
                  <div className="msg-content">
                    <span className="msg-speaker">
                      {msg.speaker === 'ai' ? 'Interviewer' : 'You'}
                      {msg.type === 'backchannel' && <span className="msg-tag">backchannel</span>}
                      {msg.type === 'question' && <span className="msg-tag q-tag">Q{(msg.questionIndex ?? 0) + 1}</span>}
                    </span>
                    <p className="msg-text">{msg.text}</p>
                  </div>
                </div>
              ))}

              {liveText && (
                <div className="transcript-msg user live">
                  <div className="msg-avatar">👤</div>
                  <div className="msg-content">
                    <span className="msg-speaker">You <span className="msg-tag live-tag">live</span></span>
                    <p className="msg-text">{liveText}</p>
                  </div>
                </div>
              )}

              {transcript.length === 0 && !liveText && (
                <div className="transcript-empty">
                  <p>Your conversation will appear here...</p>
                </div>
              )}
            </div>
          </div>

          {/* User mic section */}
          <div className="user-mic-section">
            <div className="mic-waveform">
              <WaveformVisualizer
                isActive={micActive}
                color="#06b6d4"
                height={40}
                barCount={24}
              />
            </div>
            <div className={`mic-indicator ${micActive ? 'active' : ''}`}>
              <div className="mic-dot" />
              <span>{micActive ? 'Your mic is active — speak now' : micError ? 'Mic blocked — grant permission above' : 'Mic inactive'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="session-controls">
        <div className="controls-inner">
          <div className="q-dots">
            {sessionData.questions.map((_, i) => (
              <div key={i} className={`q-dot ${i === currentQ ? 'active' : i < currentQ ? 'done' : ''}`} />
            ))}
          </div>

          <div className="controls-buttons">
            {phase === 'listening' && (
              <button className="btn btn-secondary" onClick={handleNext}>
                {isLastQuestion ? 'Finish Answer' : 'Next Question →'}
              </button>
            )}
            <button
              className="btn btn-primary finish-btn"
              onClick={handleFinish}
            >
              {isLastQuestion && phase === 'listening' ? '🏁 End & Get Feedback' : '⏹️ End Interview'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Session() {
  return (
    <ProtectedRoute>
      <SessionContent />
    </ProtectedRoute>
  );
}
