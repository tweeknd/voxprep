'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth } from '@/components/AuthProvider';

const FEATURES = [
  {
    icon: '🎯',
    title: 'Questions that fit your role',
    desc: 'Tell us your target role, experience, and tech stack — the AI builds a question set around that. No two sessions are alike.',
    badge: 'AI-Powered',
    badgeClass: 'badge-violet',
  },
  {
    icon: '🎙️',
    title: 'Just talk, like a real interview',
    desc: 'Use your mic to answer questions out loud. The AI responds in real-time, just like an actual interviewer would.',
    badge: 'Real-Time',
    badgeClass: 'badge-cyan',
  },
  {
    icon: '📊',
    title: 'Honest, detailed feedback',
    desc: 'See how you scored across 5 areas, get per-question breakdowns, and know exactly what to work on next.',
    badge: 'Data-Driven',
    badgeClass: 'badge-emerald',
  },
];

const STEPS = [
  { num: '01', title: 'Set up', desc: 'Pick your role, level, and what kind of questions you want', icon: '⚙️' },
  { num: '02', title: 'Practice', desc: 'Answer questions out loud with the AI interviewer', icon: '🗣️' },
  { num: '03', title: 'Learn', desc: 'Get a breakdown of what you did well and what to improve', icon: '📈' },
];

const STATS = [
  { value: '10K+', label: 'Interviews Practiced' },
  { value: '95%', label: 'User Satisfaction' },
  { value: '47', label: 'Tech Stacks Supported' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const { user } = useAuth();
  useEffect(() => setMounted(true), []);

  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
          <div className="hero-grid" />
        </div>

        <div className="container hero-content">
          <div className={`hero-badge badge badge-violet ${mounted ? 'animate-fade-in-up stagger-1' : ''}`}>
            Interview Practice, Reimagined
          </div>
          <h1 className={`hero-title ${mounted ? 'animate-fade-in-up stagger-2' : ''}`}>
            Ace Your Next
            <span className="hero-title-gradient"> Interview</span>
          </h1>
          <p className={`hero-subtitle ${mounted ? 'animate-fade-in-up stagger-3' : ''}`}>
            Practice with an AI that adapts to your role, experience, and stack.
            Get real feedback on what you said — not just how you said it.
          </p>
          <div className={`hero-actions ${mounted ? 'animate-fade-in-up stagger-4' : ''}`}>
            <Link href={user ? '/interview' : '/signup'} className="btn btn-primary btn-lg hero-cta">
              <span>{user ? 'Continue Practicing' : 'Get Started Free'}</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            {user ? (
              <Link href="/history" className="btn btn-secondary btn-lg">
                View History
              </Link>
            ) : (
              <a href="#features" className="btn btn-secondary btn-lg">
                Learn More
              </a>
            )}
          </div>

          <div className={`hero-visual ${mounted ? 'animate-fade-in-up stagger-5' : ''}`}>
            <div className="hero-mockup">
              <div className="mockup-header">
                <div className="mockup-dots">
                  <span /><span /><span />
                </div>
                <span className="mockup-title">VoxPrep Interview Session</span>
              </div>
              <div className="mockup-body">
                <div className="mockup-ai-msg">
                  <div className="mockup-avatar">🤖</div>
                  <div className="mockup-bubble mockup-bubble-ai">
                    Tell me about a time you had to deal with a difficult team member. How did you handle the situation?
                  </div>
                </div>
                <div className="mockup-user-msg">
                  <div className="mockup-bubble mockup-bubble-user">
                    In my previous role at a startup, there was a colleague who frequently...
                  </div>
                  <div className="mockup-avatar-user">👤</div>
                </div>
                <div className="mockup-ai-msg">
                  <div className="mockup-avatar">🤖</div>
                  <div className="mockup-bubble mockup-bubble-ai mockup-bubble-short">
                    Mhm, go on...
                  </div>
                </div>
                <div className="mockup-listening">
                  <div className="mockup-mic-pulse" />
                  <span>Listening...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Features</span>
            <h2 className="section-title">What you get</h2>
            <p className="section-subtitle">
              Everything you need in one place — from AI-generated questions to voice practice and honest scoring.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-card glass-card">
                <div className="feature-icon">{f.icon}</div>
                <span className={`badge ${f.badgeClass}`}>{f.badge}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-label">How it works</span>
            <h2 className="section-title">Three steps, that's it</h2>
          </div>

          <div className="steps-grid">
            {STEPS.map((s, i) => (
              <div key={i} className="step-card">
                <div className="step-line" />
                <div className="step-num-wrap">
                  <span className="step-num">{s.num}</span>
                  <span className="step-icon">{s.icon}</span>
                </div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s, i) => (
              <div key={i} className="stat-card">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card glass-card">
            <div className="cta-glow" />
            <h2 className="cta-title">Ready to give it a try?</h2>
            <p className="cta-desc">{user ? `Hey ${user.name.split(' ')[0]}, jump into another round whenever you're ready.` : 'It takes about 30 seconds to set up. No credit card needed.'}</p>
            <Link href={user ? '/interview' : '/signup'} className="btn btn-primary btn-lg">
              {user ? 'Start a new session →' : 'Sign up free →'}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-logo">VoxPrep</span>
          <span className="footer-copy">© 2025 VoxPrep. Built with AI.</span>
        </div>
      </footer>

      <style jsx>{`
        .landing {
          overflow-x: hidden;
        }

        /* === HERO === */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: var(--space-4xl) 0 var(--space-3xl);
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }

        .hero-orb-1 {
          width: 600px;
          height: 600px;
          top: -200px;
          left: -200px;
          background: rgba(124, 58, 237, 0.15);
          animation: float 8s ease-in-out infinite;
        }

        .hero-orb-2 {
          width: 400px;
          height: 400px;
          top: 100px;
          right: -100px;
          background: rgba(6, 182, 212, 0.1);
          animation: float 10s ease-in-out infinite 2s;
        }

        .hero-orb-3 {
          width: 300px;
          height: 300px;
          bottom: -100px;
          left: 30%;
          background: rgba(124, 58, 237, 0.08);
          animation: float 12s ease-in-out infinite 4s;
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(124, 58, 237, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124, 58, 237, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(circle at 50% 50%, black 30%, transparent 80%);
          -webkit-mask-image: radial-gradient(circle at 50% 50%, black 30%, transparent 80%);
        }

        .hero-content {
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .hero-badge {
          margin-bottom: var(--space-lg);
        }

        .hero-title {
          font-size: var(--font-size-6xl);
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.03em;
          margin-bottom: var(--space-lg);
        }

        .hero-title-gradient {
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: var(--font-size-xl);
          color: var(--text-secondary);
          max-width: 640px;
          margin: 0 auto var(--space-2xl);
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          gap: var(--space-md);
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: var(--space-4xl);
        }

        .hero-cta {
          gap: 10px;
        }

        /* Mockup */
        .hero-visual {
          max-width: 600px;
          margin: 0 auto;
        }

        .hero-mockup {
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-lg), var(--shadow-glow);
        }

        .mockup-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 20px;
          background: var(--bg-tertiary);
          border-bottom: 1px solid var(--border-subtle);
        }

        .mockup-dots {
          display: flex;
          gap: 6px;
        }

        .mockup-dots span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .mockup-dots span:nth-child(1) { background: #f43f5e; }
        .mockup-dots span:nth-child(2) { background: #f59e0b; }
        .mockup-dots span:nth-child(3) { background: #10b981; }

        .mockup-title {
          font-size: var(--font-size-xs);
          color: var(--text-muted);
          font-weight: 500;
        }

        .mockup-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mockup-ai-msg, .mockup-user-msg {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }

        .mockup-user-msg {
          justify-content: flex-end;
        }

        .mockup-avatar, .mockup-avatar-user {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          flex-shrink: 0;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-subtle);
        }

        .mockup-bubble {
          padding: 12px 16px;
          border-radius: 16px;
          font-size: var(--font-size-sm);
          line-height: 1.5;
          max-width: 80%;
        }

        .mockup-bubble-ai {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          border-bottom-left-radius: 4px;
        }

        .mockup-bubble-user {
          background: rgba(124, 58, 237, 0.2);
          border: 1px solid rgba(124, 58, 237, 0.3);
          color: var(--text-primary);
          border-bottom-right-radius: 4px;
        }

        .mockup-bubble-short {
          color: var(--text-secondary);
          font-style: italic;
        }

        .mockup-listening {
          display: flex;
          align-items: center;
          gap: 10px;
          justify-content: center;
          padding: 12px;
          color: var(--accent-cyan);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }

        .mockup-mic-pulse {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--accent-cyan);
          animation: pulse-soft 1.5s infinite;
          box-shadow: 0 0 8px rgba(6, 182, 212, 0.5);
        }

        /* === FEATURES === */
        .features {
          padding: var(--space-4xl) 0;
          position: relative;
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-xl);
        }

        .feature-card {
          padding: var(--space-2xl);
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .feature-icon {
          font-size: 2.5rem;
          margin-bottom: var(--space-sm);
        }

        .feature-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
        }

        .feature-desc {
          color: var(--text-secondary);
          font-size: var(--font-size-sm);
          line-height: 1.7;
        }

        .feature-card .badge {
          align-self: flex-start;
        }

        /* === HOW IT WORKS === */
        .how-it-works {
          padding: var(--space-4xl) 0;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-2xl);
          position: relative;
        }

        .step-card {
          text-align: center;
          position: relative;
          padding: var(--space-xl);
        }

        .step-line {
          display: none;
        }

        .step-num-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--bg-tertiary);
          border: 2px solid var(--border-medium);
          margin-bottom: var(--space-lg);
        }

        .step-num {
          font-size: var(--font-size-xl);
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .step-icon {
          position: absolute;
          top: -8px;
          right: -8px;
          font-size: 1.2rem;
        }

        .step-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          margin-bottom: var(--space-sm);
        }

        .step-desc {
          color: var(--text-secondary);
          font-size: var(--font-size-sm);
        }

        /* === STATS === */
        .stats-section {
          padding: var(--space-3xl) 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-xl);
        }

        .stat-card {
          text-align: center;
          padding: var(--space-xl);
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .stat-value {
          display: block;
          font-size: var(--font-size-4xl);
          font-weight: 900;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: var(--space-xs);
        }

        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          font-weight: 500;
        }

        /* === CTA === */
        .cta-section {
          padding: var(--space-4xl) 0;
        }

        .cta-card {
          text-align: center;
          padding: var(--space-3xl) var(--space-2xl);
          position: relative;
          overflow: hidden;
        }

        .cta-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 400px;
          height: 400px;
          transform: translate(-50%, -50%);
          background: radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%);
          pointer-events: none;
        }

        .cta-title {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          margin-bottom: var(--space-md);
          position: relative;
        }

        .cta-desc {
          color: var(--text-secondary);
          font-size: var(--font-size-lg);
          margin-bottom: var(--space-2xl);
          position: relative;
        }

        .cta-card .btn {
          position: relative;
        }

        /* === FOOTER === */
        .footer {
          padding: var(--space-2xl) 0;
          border-top: 1px solid var(--border-subtle);
        }

        .footer-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-logo {
          font-weight: 800;
          font-size: var(--font-size-lg);
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-copy {
          color: var(--text-muted);
          font-size: var(--font-size-sm);
        }

        /* === RESPONSIVE === */
        @media (max-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .hero {
            padding-top: var(--space-3xl);
          }
          .features-grid,
          .steps-grid {
            grid-template-columns: 1fr;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .hero-title {
            font-size: var(--font-size-4xl);
          }
          .footer-inner {
            flex-direction: column;
            gap: var(--space-md);
          }
        }
      `}</style>
    </div>
  );
}
