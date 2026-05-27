'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import CircularProgress from '@/components/CircularProgress';
import CategoryBar from '@/components/CategoryBar';
import { useAuth } from '@/components/AuthProvider';
import ProtectedRoute from '@/components/ProtectedRoute';
import './feedback.css';

const CATEGORY_ICONS = {
  communication: '💬',
  technicalAccuracy: '🔧',
  problemSolving: '🧩',
  confidence: '💪',
  relevance: '🎯',
};

const CATEGORY_LABELS = {
  communication: 'Communication',
  technicalAccuracy: 'Technical Accuracy',
  problemSolving: 'Problem Solving',
  confidence: 'Confidence & Delivery',
  relevance: 'Relevance',
};

function FeedbackContent() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [requestData, setRequestData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState(null);
  const [expandedQ, setExpandedQ] = useState(null);
  const hasEvaluated = useRef(false);

  useEffect(() => {
    if (hasEvaluated.current) return;
    hasEvaluated.current = true;

    const raw = sessionStorage.getItem('voxprep_feedback_request');
    if (!raw) {
      router.push('/interview');
      return;
    }
    const data = JSON.parse(raw);
    setRequestData(data);

    const evaluate = async () => {
      try {
        const res = await fetch('/api/evaluate-transcript', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        const result = await res.json();
        if (result.error) {
          setError(result.error);
        } else {
          setFeedback(result);
          // Save to per-user history
          if (user?.id) {
            const historyKey = `voxprep_history_${user.id}`;
            const history = JSON.parse(localStorage.getItem(historyKey) || '[]');
            history.unshift({ ...result, config: data.config, timestamp: Date.now() });
            localStorage.setItem(historyKey, JSON.stringify(history.slice(0, 50)));
          }
        }
      } catch (err) {
        setError('Failed to evaluate your interview. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    evaluate();
  }, [router]);

  if (loading) {
    return (
      <div className="feedback-loading">
        <div className="loading-content">
          <div className="loading-spinner" />
          <h2>Reviewing your answers...</h2>
          <p>Hang tight — we're going through each response carefully</p>
          <div className="loading-steps">
            <div className="loading-step active">
              <span className="loading-dot" />
              <span>Reading through the transcript</span>
            </div>
            <div className="loading-step">
              <span className="loading-dot" />
              <span>Checking how accurate your answers are</span>
            </div>
            <div className="loading-step">
              <span className="loading-dot" />
              <span>Looking at delivery and confidence</span>
            </div>
            <div className="loading-step">
              <span className="loading-dot" />
              <span>Putting together your feedback</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="feedback-error">
        <div className="error-content glass-card">
          <span className="error-icon">⚠️</span>
          <h2>Evaluation Error</h2>
          <p>{error}</p>
          <div className="error-actions">
            <Link href="/interview" className="btn btn-primary">Try Again</Link>
            <button className="btn btn-secondary" onClick={() => window.location.reload()}>Retry</button>
          </div>
        </div>
      </div>
    );
  }

  if (!feedback) return null;

  const overallScore = feedback.overallScore ?? 0;
  const categories = feedback.categories ?? {};
  const strengths = feedback.strengths ?? [];
  const improvements = feedback.improvements ?? [];
  const questionFeedback = feedback.questionFeedback ?? [];
  const proctoring = requestData?.proctoring ?? null;
  const totalFlags = proctoring?.totalFlags ?? 0;

  const getScoreColor = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'mid';
    if (score >= 40) return 'low-mid';
    return 'low';
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Nailed it';
    if (score >= 80) return 'Solid';
    if (score >= 70) return 'Pretty good';
    if (score >= 60) return 'Getting there';
    if (score >= 40) return 'Room to grow';
    return 'Keep at it';
  };

  return (
    <div className="feedback-page">
      <div className="container">
        {/* Header */}
        <div className="feedback-header">
          <div className="header-text">
            <span className="section-label">Interview Feedback</span>
            <h1 className="section-title">Here's how you did</h1>
            <div className="header-meta">
              <span className="badge badge-violet">{requestData?.config?.role}</span>
              <span className="badge badge-cyan">{requestData?.config?.interviewType}</span>
              <span className="badge badge-emerald">{requestData?.config?.experienceLevel}</span>
              {totalFlags > 0 && (
                <span className="badge badge-rose">⚠ {totalFlags} Proctor {totalFlags === 1 ? 'Flag' : 'Flags'}</span>
              )}
            </div>
            <div className="scoring-methodology">
              <div className="methodology-badge">
                <span className="methodology-icon">⚖️</span>
                <span>Scoring: <strong>80% Answer Correctness</strong> + <strong>20% Delivery & Confidence</strong></span>
              </div>
            </div>
          </div>
          <div className="header-score">
            <CircularProgress score={overallScore} size={200} />
            <span className={`score-verdict ${getScoreColor(overallScore)}`}>
              {getScoreLabel(overallScore)}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="feedback-tabs">
          {['overview', 'questions', 'transcript'].map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'overview' ? 'Overview' : tab === 'questions' ? 'Question by Question' : 'Full Transcript'}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="feedback-content">
          {activeTab === 'overview' && (
            <div className="tab-overview animate-fade-in">
              {/* Proctor Integrity Card */}
              {proctoring && (
                <div className="overview-section">
                  <h3 className="overview-section-title">Session Integrity</h3>
                  <div className={`proctor-report glass-card ${totalFlags === 0 ? 'clean' : totalFlags <= 3 ? 'minor' : 'flagged'}`}>
                    <div className="proctor-report-header">
                      <div className="proctor-report-status">
                        <span className={`proctor-status-dot ${totalFlags === 0 ? 'green' : totalFlags <= 3 ? 'yellow' : 'red'}`} />
                        <span className="proctor-status-text">
                          {totalFlags === 0 ? '✅ Clean Session — No violations detected' :
                           totalFlags <= 3 ? `⚠️ Minor Issues — ${totalFlags} flag${totalFlags > 1 ? 's' : ''} detected` :
                           `🚨 Integrity Concern — ${totalFlags} flags detected`}
                        </span>
                      </div>
                    </div>
                    <div className="proctor-report-grid">
                      <div className={`proctor-report-item ${(proctoring.counts?.no_face || 0) === 0 ? 'ok' : 'flagged'}`}>
                        <span className="proctor-item-icon">😶</span>
                        <div className="proctor-item-info">
                          <span className="proctor-item-label">No Face Detected</span>
                          <span className="proctor-item-count">{proctoring.counts?.no_face || 0}</span>
                        </div>
                      </div>
                      <div className={`proctor-report-item ${(proctoring.counts?.multiple_faces || 0) === 0 ? 'ok' : 'flagged'}`}>
                        <span className="proctor-item-icon">👥</span>
                        <div className="proctor-item-info">
                          <span className="proctor-item-label">Multiple Faces</span>
                          <span className="proctor-item-count">{proctoring.counts?.multiple_faces || 0}</span>
                        </div>
                      </div>
                      <div className={`proctor-report-item ${(proctoring.counts?.tab_switch || 0) === 0 ? 'ok' : 'flagged'}`}>
                        <span className="proctor-item-icon">↗️</span>
                        <div className="proctor-item-info">
                          <span className="proctor-item-label">Tab Switches</span>
                          <span className="proctor-item-count">{proctoring.counts?.tab_switch || 0}</span>
                        </div>
                      </div>
                      <div className={`proctor-report-item ${(proctoring.counts?.window_blur || 0) === 0 ? 'ok' : 'flagged'}`}>
                        <span className="proctor-item-icon">🪟</span>
                        <div className="proctor-item-info">
                          <span className="proctor-item-label">Window Unfocused</span>
                          <span className="proctor-item-count">{proctoring.counts?.window_blur || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Score Breakdown Legend */}
              <div className="overview-section">
                <h3 className="overview-section-title">How we scored this</h3>
                <div className="score-methodology-card glass-card">
                  <div className="methodology-row">
                    <div className="methodology-item correctness">
                      <div className="methodology-bar">
                        <div className="methodology-fill" style={{ width: '80%' }}></div>
                      </div>
                      <div className="methodology-info">
                        <span className="methodology-label">Answer Correctness</span>
                        <span className="methodology-weight">80%</span>
                      </div>
                      <p className="methodology-desc">Factual accuracy, key concepts covered, technical depth, completeness of answer</p>
                    </div>
                    <div className="methodology-item delivery">
                      <div className="methodology-bar">
                        <div className="methodology-fill" style={{ width: '20%' }}></div>
                      </div>
                      <div className="methodology-info">
                        <span className="methodology-label">Delivery & Confidence</span>
                        <span className="methodology-weight">20%</span>
                      </div>
                      <p className="methodology-desc">Communication clarity, answer structure, confidence, professional tone</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="overview-section">
                <h3 className="overview-section-title">Breakdown by category</h3>
                <div className="categories-grid glass-card">
                  {Object.entries(categories).map(([key, value], i) => (
                    <CategoryBar
                      key={key}
                      label={CATEGORY_LABELS[key] || key}
                      score={value ?? 0}
                      icon={CATEGORY_ICONS[key] || '📌'}
                      delay={i * 100}
                    />
                  ))}
                </div>
              </div>

              <div className="overview-two-col">
                {/* Strengths */}
                <div className="overview-section">
                  <h3 className="overview-section-title">What went well</h3>
                  <div className="feedback-list">
                    {strengths.map((s, i) => (
                      <div key={i} className="feedback-item strength glass-card">
                        <span className="feedback-item-icon">+</span>
                        <p>{s}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Improvements */}
                <div className="overview-section">
                  <h3 className="overview-section-title">Where to focus next</h3>
                  <div className="feedback-list">
                    {improvements.map((s, i) => (
                      <div key={i} className="feedback-item improvement glass-card">
                        <span className="feedback-item-icon">→</span>
                        <p>{s}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="tab-questions animate-fade-in">
              {questionFeedback.map((qf, i) => (
                <div key={i} className={`question-card glass-card ${expandedQ === i ? 'expanded' : ''}`}>
                  <div
                    className="question-card-header"
                    onClick={() => setExpandedQ(expandedQ === i ? null : i)}
                    style={{ cursor: 'pointer' }}
                  >
                    <span className="question-num">Q{i + 1}</span>
                    <h4 className="question-text">{qf.question}</h4>
                    <div className="question-scores">
                      {qf.score !== undefined && qf.score !== null && (
                        <span className={`question-score ${getScoreColor(qf.score)}`}>
                          {qf.score}/100
                        </span>
                      )}
                      <span className="expand-icon">{expandedQ === i ? '▲' : '▼'}</span>
                    </div>
                  </div>

                  {/* Score Breakdown Bar */}
                  <div className="score-breakdown">
                    <div className="breakdown-bar">
                      <div
                        className="breakdown-correctness"
                        style={{ width: `${(qf.correctnessScore || 0) / 80 * 100}%` }}
                        title={`Correctness: ${qf.correctnessScore || 0}/80`}
                      >
                        <span className="breakdown-label">Correctness: {qf.correctnessScore || 0}/80</span>
                      </div>
                      <div
                        className="breakdown-delivery"
                        style={{ width: `${(qf.deliveryScore || 0) / 20 * 100}%` }}
                        title={`Delivery: ${qf.deliveryScore || 0}/20`}
                      >
                        <span className="breakdown-label">Delivery: {qf.deliveryScore || 0}/20</span>
                      </div>
                    </div>
                  </div>

                  {qf.userAnswer && (
                    <div className="question-answer">
                      <span className="qa-label">Your answer</span>
                      <p>{qf.userAnswer}</p>
                    </div>
                  )}

                  {qf.feedback && (
                    <div className="question-feedback">
                      <span className="qa-label">Feedback</span>
                      <p>{qf.feedback}</p>
                    </div>
                  )}

                  {/* Expanded details */}
                  {expandedQ === i && (
                    <div className="question-details animate-fade-in">
                      {/* Ideal Answer */}
                      {qf.idealAnswer && (
                        <div className="detail-section ideal-answer">
                          <span className="detail-label">What a strong answer looks like</span>
                          <p>{qf.idealAnswer}</p>
                        </div>
                      )}

                      {/* Key Points Analysis */}
                      <div className="key-points-grid">
                        {qf.keyPointsCovered?.length > 0 && (
                          <div className="detail-section points-covered">
                            <span className="detail-label">Points you covered</span>
                            <ul>
                              {qf.keyPointsCovered.map((pt, j) => (
                                <li key={j}>{pt}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {qf.keyPointsMissed?.length > 0 && (
                          <div className="detail-section points-missed">
                            <span className="detail-label">Points you missed</span>
                            <ul>
                              {qf.keyPointsMissed.map((pt, j) => (
                                <li key={j}>{pt}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Factual Errors */}
                      {qf.factualErrors?.length > 0 && (
                        <div className="detail-section factual-errors">
                          <span className="detail-label">Factual errors</span>
                          <ul>
                            {qf.factualErrors.map((err, j) => (
                              <li key={j}>{err}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {questionFeedback.length === 0 && (
                <div className="transcript-empty-msg">
                  <p>No question-level feedback available.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'transcript' && (
            <div className="tab-transcript animate-fade-in">
              <div className="transcript-full glass-card">
                {requestData?.transcript?.map((msg, i) => (
                  <div key={i} className={`transcript-line ${msg.speaker}`}>
                    <span className="tl-speaker">
                      {msg.speaker === 'ai' ? 'Interviewer' : 'You'}
                    </span>
                    <p className="tl-text">{msg.text}</p>
                  </div>
                ))}
                {(!requestData?.transcript || requestData.transcript.length === 0) && (
                  <p className="transcript-empty-msg">No transcript data available.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="feedback-actions">
          <Link href="/interview" className="btn btn-primary btn-lg">
            Try Another Round
          </Link>
          <Link href="/history" className="btn btn-secondary btn-lg">
            Past Sessions
          </Link>
          <Link href="/" className="btn btn-secondary btn-lg">
            ← Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Feedback() {
  return (
    <ProtectedRoute>
      <FeedbackContent />
    </ProtectedRoute>
  );
}
