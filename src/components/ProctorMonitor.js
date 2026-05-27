'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import './ProctorMonitor.css';

const VIOLATION_LABELS = {
  no_face: '😶 No face detected',
  multiple_faces: '👥 Multiple faces detected',
  tab_switch: '↗️ Tab switched',
  window_blur: '🪟 Window unfocused',
  face_turned: '👤 Face turned away',
};

const DETECTION_INTERVAL = 3000; // Check every 3 seconds (increased to reduce load)
const NO_FACE_GRACE_PERIOD = 5000; // 5 seconds before flagging no face

export default function ProctorMonitor({ videoRef, isActive, onViolationsUpdate }) {
  const [status, setStatus] = useState('initializing');
  const [faceCount, setFaceCount] = useState(0);
  const [violations, setViolations] = useState([]);
  const [violationCounts, setViolationCounts] = useState({
    no_face: 0,
    multiple_faces: 0,
    tab_switch: 0,
    window_blur: 0,
  });
  const [showLog, setShowLog] = useState(false);
  const [proctorAvailable, setProctorAvailable] = useState(false);

  const detectorRef = useRef(null);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);
  const noFaceStartRef = useRef(null);
  const violationsRef = useRef([]);
  const violationCountsRef = useRef({ no_face: 0, multiple_faces: 0, tab_switch: 0, window_blur: 0 });
  const isDetectingRef = useRef(false); // Prevent overlapping detections

  // Add a violation
  const addViolation = useCallback((type) => {
    const violation = {
      type,
      label: VIOLATION_LABELS[type] || type,
      timestamp: Date.now(),
      time: new Date().toLocaleTimeString(),
    };

    violationsRef.current = [...violationsRef.current, violation];
    setViolations([...violationsRef.current]);

    violationCountsRef.current = {
      ...violationCountsRef.current,
      [type]: (violationCountsRef.current[type] || 0) + 1,
    };
    setViolationCounts({ ...violationCountsRef.current });

    onViolationsUpdate?.(violationsRef.current, violationCountsRef.current);
  }, [onViolationsUpdate]);

  // Initialize face detector
  useEffect(() => {
    if (!isActive) return;

    const initDetector = async () => {
      // Check FaceDetector availability at runtime (not module level) to avoid SSR issues
      const hasFaceDetector = typeof window !== 'undefined' && 'FaceDetector' in window;

      if (hasFaceDetector) {
        try {
          detectorRef.current = new window.FaceDetector({
            maxDetectedFaces: 5,
            fastMode: true,
          });
          setProctorAvailable(true);
          setStatus('monitoring');
        } catch (e) {
          console.log('FaceDetector init failed:', e);
          setProctorAvailable(false);
          setStatus('monitoring');
        }
      } else {
        setProctorAvailable(false);
        setStatus('monitoring');
      }
    };

    // Create offscreen canvas for frame capture
    try {
      canvasRef.current = document.createElement('canvas');
      canvasRef.current.width = 160; // Reduced from 320 to decrease memory usage
      canvasRef.current.height = 120; // Reduced from 240
    } catch (e) {
      console.log('Canvas creation failed:', e);
    }

    initDetector();

    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [isActive]);

  // Face detection loop
  useEffect(() => {
    if (!isActive || status === 'initializing') return;

    const detectFaces = async () => {
      // Prevent overlapping detection calls that can crash the tab
      if (isDetectingRef.current) return;
      isDetectingRef.current = true;

      try {
        const video = videoRef?.current;
        if (!video || video.readyState < 2 || video.videoWidth === 0) {
          isDetectingRef.current = false;
          return;
        }

        const canvas = canvasRef.current;
        if (!canvas) {
          isDetectingRef.current = false;
          return;
        }

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          isDetectingRef.current = false;
          return;
        }

        // Wrap drawImage in try-catch — this can throw if video source is broken
        try {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        } catch (e) {
          isDetectingRef.current = false;
          return;
        }

        if (detectorRef.current && proctorAvailable) {
          // Use native FaceDetector
          try {
            const faces = await detectorRef.current.detect(canvas);
            setFaceCount(faces.length);

            if (faces.length === 0) {
              if (!noFaceStartRef.current) {
                noFaceStartRef.current = Date.now();
              } else if (Date.now() - noFaceStartRef.current > NO_FACE_GRACE_PERIOD) {
                addViolation('no_face');
                setStatus('alert');
                noFaceStartRef.current = Date.now();
              }
            } else {
              noFaceStartRef.current = null;

              if (faces.length > 1) {
                addViolation('multiple_faces');
                setStatus('alert');
              } else {
                setStatus('monitoring');
              }
            }
          } catch (e) {
            // Detection error — skip this frame silently
            console.log('Face detection frame skipped');
          }
        } else {
          // Fallback: Simple canvas brightness analysis
          // Use a try-catch because getImageData can fail on tainted canvases
          try {
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            let totalBrightness = 0;
            let pixelCount = 0;
            const sampleStep = 40; // Sample every 40th pixel (was 20) for less CPU

            for (let i = 0; i < data.length; i += 4 * sampleStep) {
              const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
              totalBrightness += brightness;
              pixelCount++;
            }

            if (pixelCount === 0) {
              isDetectingRef.current = false;
              return;
            }

            const avgBrightness = totalBrightness / pixelCount;

            // Calculate variance (movement/presence indicator)
            let variance = 0;
            for (let i = 0; i < data.length; i += 4 * sampleStep) {
              const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
              variance += Math.pow(brightness - avgBrightness, 2);
            }
            variance /= pixelCount;

            // Very low variance = blank/covered camera, very dark = no one there
            if (avgBrightness < 15 || variance < 50) {
              if (!noFaceStartRef.current) {
                noFaceStartRef.current = Date.now();
              } else if (Date.now() - noFaceStartRef.current > NO_FACE_GRACE_PERIOD) {
                addViolation('no_face');
                setStatus('warning');
                noFaceStartRef.current = Date.now();
              }
            } else {
              noFaceStartRef.current = null;
              setStatus('monitoring');
            }

            setFaceCount(avgBrightness >= 15 && variance >= 50 ? 1 : 0);
          } catch (e) {
            // getImageData failed (tainted canvas, etc.) — skip silently
            console.log('Canvas analysis skipped:', e.message);
          }
        }
      } catch (e) {
        // Catch-all to prevent any unhandled exception from crashing the tab
        console.log('Proctor detection error:', e.message);
      } finally {
        isDetectingRef.current = false;
      }
    };

    // Delay the first detection to let the video stream fully initialize
    const startTimeout = setTimeout(() => {
      detectFaces();
      intervalRef.current = setInterval(detectFaces, DETECTION_INTERVAL);
    }, 2000);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [isActive, status, proctorAvailable, videoRef, addViolation]);

  // Tab visibility detection
  useEffect(() => {
    if (!isActive) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        addViolation('tab_switch');
        setStatus('alert');
      }
    };

    const handleWindowBlur = () => {
      addViolation('window_blur');
      setStatus('warning');
    };

    const handleWindowFocus = () => {
      setTimeout(() => {
        if (faceCount >= 1) setStatus('monitoring');
      }, 1000);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, [isActive, addViolation, faceCount]);

  if (!isActive) return null;

  const totalViolations = Object.values(violationCounts).reduce((a, b) => a + b, 0);
  // Safe check for document.hidden (avoid SSR issues)
  const isTabActive = typeof document !== 'undefined' ? !document.hidden : true;

  return (
    <div className={`proctor-panel ${status}`}>
      {/* Status header */}
      <div className="proctor-header" onClick={() => setShowLog(!showLog)}>
        <div className="proctor-status-left">
          <div className={`proctor-dot ${status}`} />
          <span className="proctor-label">
            {status === 'initializing' ? 'Starting proctor...' :
             status === 'monitoring' ? 'Proctoring Active' :
             status === 'warning' ? '⚠️ Warning' :
             '🚨 Violation Detected'}
          </span>
        </div>
        <div className="proctor-status-right">
          <span className="proctor-face-count" title="Detected faces">
            👤 {faceCount}
          </span>
          {totalViolations > 0 && (
            <span className="proctor-violation-badge">
              {totalViolations} {totalViolations === 1 ? 'flag' : 'flags'}
            </span>
          )}
          <button className="proctor-toggle" title={showLog ? 'Hide log' : 'Show log'}>
            {showLog ? '▲' : '▼'}
          </button>
        </div>
      </div>

      {/* Feature indicators */}
      <div className="proctor-indicators">
        <div className={`proctor-ind ${faceCount === 1 ? 'ok' : faceCount > 1 ? 'alert' : 'warn'}`}>
          <span className="ind-icon">{faceCount === 1 ? '✅' : faceCount > 1 ? '🚨' : '😶'}</span>
          <span className="ind-label">
            {faceCount === 1 ? 'Face OK' : faceCount > 1 ? `${faceCount} Faces!` : 'No Face'}
          </span>
        </div>
        <div className={`proctor-ind ${isTabActive ? 'ok' : 'alert'}`}>
          <span className="ind-icon">{isTabActive ? '✅' : '↗️'}</span>
          <span className="ind-label">{isTabActive ? 'Tab Active' : 'Tab Left'}</span>
        </div>
        <div className={`proctor-ind ${proctorAvailable ? 'ok' : 'warn'}`}>
          <span className="ind-icon">{proctorAvailable ? '🛡️' : '🔍'}</span>
          <span className="ind-label">{proctorAvailable ? 'AI Proctor' : 'Basic Mode'}</span>
        </div>
      </div>

      {/* Violation log */}
      {showLog && (
        <div className="proctor-log">
          <div className="proctor-log-header">
            <h4>Violation Log</h4>
            <div className="proctor-counts">
              {Object.entries(violationCounts).map(([key, count]) => (
                count > 0 && (
                  <span key={key} className="proctor-count-chip">
                    {VIOLATION_LABELS[key]?.split(' ')[0]} {count}
                  </span>
                )
              ))}
            </div>
          </div>
          <div className="proctor-log-body">
            {violations.length === 0 ? (
              <p className="proctor-log-empty">No violations recorded. Keep it up! 🎯</p>
            ) : (
              violations.slice(-10).reverse().map((v, i) => (
                <div key={i} className={`proctor-log-item ${v.type}`}>
                  <span className="log-time">{v.time}</span>
                  <span className="log-label">{v.label}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
