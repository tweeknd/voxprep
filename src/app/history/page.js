'use client';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useAuth } from '@/components/AuthProvider';
import ProtectedRoute from '@/components/ProtectedRoute';
import './history.css';

const CATEGORY_LABELS = {
  communication: 'Communication',
  technicalAccuracy: 'Technical',
  problemSolving: 'Problem Solving',
  confidence: 'Confidence',
  relevance: 'Relevance',
};

function getScoreColor(score) {
  if (score >= 80) return 'high';
  if (score >= 60) return 'mid';
  if (score >= 40) return 'low-mid';
  return 'low';
}

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function HistoryContent() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!user) return;
    try {
      const data = JSON.parse(localStorage.getItem(`voxprep_history_${user.id}`) || '[]');
      setHistory(data);
    } catch {
      setHistory([]);
    }
    setMounted(true);
  }, [user]);

  const stats = useMemo(() => {
    if (history.length === 0) return { total: 0, avgScore: 0, bestScore: 0, streak: 0 };
    const scores = history.map(h => h.overallScore || 0);
    return {
      total: history.length,
      avgScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      bestScore: Math.max(...scores),
      streak: calculateStreak(history),
    };
  }, [history]);

  const handleClearHistory = () => {
    if (!user) return;
    if (window.confirm('Are you sure you want to clear all your interview history? This cannot be undone.')) {
      localStorage.removeItem(`voxprep_history_${user.id}`);
      setHistory([]);
    }
  };

  if (!mounted) return null;

  return (
    <div className="history-page">
      <div className="container">
        {/* Header */}
        <div className="history-header">
          <div className="history-header-left">
            <span className="section-label">Your progress</span>
            <h1 className="section-title">Past interviews</h1>
            <p className="section-subtitle" style={{ margin: 0 }}>
              See how you've been doing over time.
            </p>
          </div>
          {history.length > 0 && (
            <div className="history-header-right">
              <button className="btn-danger" onClick={handleClearHistory}>
                Clear all
              </button>
            </div>
          )}
        </div>

        {history.length === 0 ? (
          /* Empty State */
          <div className="history-empty glass-card">
            <div className="history-empty-icon">📋</div>
            <h2>Nothing here yet</h2>
            <p>Once you finish your first practice session, your results will show up here.</p>
            <Link href="/interview" className="btn btn-primary btn-lg">
              Start practicing
            </Link>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="history-stats">
              <div className="history-stat">
                <span className="history-stat-value">{stats.total}</span>
                <span className="history-stat-label">Total Interviews</span>
              </div>
              <div className="history-stat">
                <span className="history-stat-value">{stats.avgScore}%</span>
                <span className="history-stat-label">Average Score</span>
              </div>
              <div className="history-stat">
                <span className="history-stat-value">{stats.bestScore}%</span>
                <span className="history-stat-label">Best Score</span>
              </div>
              <div className="history-stat">
                <span className="history-stat-value">{stats.streak}</span>
                <span className="history-stat-label">Day Streak</span>
              </div>
            </div>

            {/* Session Cards */}
            <div className="history-grid">
              {history.map((session, i) => {
                const isExpanded = expandedId === i;
                const score = session.overallScore || 0;
                const config = session.config || {};
                const categories = session.categories || {};
                const qFeedback = session.questionFeedback || [];

                return (
                  <div
                    key={i}
                    className={`history-card glass-card ${isExpanded ? 'expanded' : ''}`}
                    onClick={() => setExpandedId(isExpanded ? null : i)}
                  >
                    <div className="history-card-main">
                      <div className={`history-card-score ${getScoreColor(score)}`}>
                        {score}
                      </div>

                      <div className="history-card-info">
                        <div className="history-card-role">{config.role || 'Interview Session'}</div>
                        <div className="history-card-meta">
                          {config.interviewType && (
                            <span className="badge badge-violet">{config.interviewType}</span>
                          )}
                          {config.experienceLevel && (
                            <span className="badge badge-cyan">{config.experienceLevel}</span>
                          )}
                          {qFeedback.length > 0 && (
                            <span className="badge badge-emerald">{qFeedback.length} Qs</span>
                          )}
                        </div>
                        <div className="history-card-date">
                          {session.timestamp ? `${formatDate(session.timestamp)} at ${formatTime(session.timestamp)}` : 'Unknown date'}
                        </div>
                      </div>

                      <span className="history-card-expand">▼</span>
                    </div>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="history-card-details" onClick={(e) => e.stopPropagation()}>
                        {/* Category Scores */}
                        {Object.keys(categories).length > 0 && (
                          <div className="history-categories">
                            {Object.entries(categories).map(([key, val]) => (
                              <div key={key} className="history-category">
                                <span className="history-category-label">
                                  {CATEGORY_LABELS[key] || key}
                                </span>
                                <span className={`history-category-score`} style={{
                                  color: val >= 80 ? '#10b981' : val >= 60 ? '#06b6d4' : val >= 40 ? '#f59e0b' : '#f43f5e'
                                }}>
                                  {val}/100
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Per-question mini bars */}
                        {qFeedback.length > 0 && (
                          <>
                            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginBottom: '8px' }}>
                              Per-question scores:
                            </p>
                            <div className="history-questions-mini">
                              {qFeedback.map((qf, qi) => (
                                <div
                                  key={qi}
                                  className={`history-q-dot ${getScoreColor(qf.score || 0)}`}
                                  title={`Q${qi + 1}: ${qf.score || 0}/100`}
                                />
                              ))}
                            </div>
                          </>
                        )}

                        {/* Strengths / Improvements preview */}
                        <div className="history-detail-row">
                          {session.strengths?.length > 0 && (
                            <div style={{ flex: 1 }}>
                              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--accent-emerald)', fontWeight: 600, marginBottom: 4 }}>
                                Best part
                              </p>
                              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-secondary)' }}>
                                {session.strengths[0]}
                              </p>
                            </div>
                          )}
                          {session.improvements?.length > 0 && (
                            <div style={{ flex: 1 }}>
                              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--accent-amber)', fontWeight: 600, marginBottom: 4 }}>
                                Work on this
                              </p>
                              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-secondary)' }}>
                                {session.improvements[0]}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function calculateStreak(history) {
  if (history.length === 0) return 0;

  const dates = history
    .map(h => h.timestamp)
    .filter(Boolean)
    .map(ts => new Date(ts).toDateString())
    .filter((v, i, a) => a.indexOf(v) === i)
    .sort((a, b) => new Date(b) - new Date(a));

  if (dates.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < dates.length; i++) {
    const d = new Date(dates[i]);
    d.setHours(0, 0, 0, 0);

    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);

    if (d.getTime() === expected.getTime()) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export default function HistoryPage() {
  return (
    <ProtectedRoute>
      <HistoryContent />
    </ProtectedRoute>
  );
}
