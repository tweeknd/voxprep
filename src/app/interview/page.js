'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import './interview.css';

const EXPERIENCE_LEVELS = ['Entry Level', 'Mid Level', 'Senior', 'Lead / Staff', 'Principal / Architect'];
const INTERVIEW_TYPES = [
  { id: 'behavioral', label: 'Behavioral', icon: '🧠', desc: 'Leadership, teamwork, conflict resolution' },
  { id: 'technical', label: 'Technical', icon: '💻', desc: 'Coding, system design, problem-solving' },
  { id: 'mixed', label: 'Mixed', icon: '🔀', desc: 'Blend of behavioral and technical questions' },
];
const TECH_STACKS = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Angular',
  'Node.js', 'Python', 'Java', 'C#', 'Go', 'Rust',
  'AWS', 'Docker', 'Kubernetes', 'SQL', 'MongoDB', 'GraphQL',
  'REST APIs', 'System Design', 'Data Structures', 'Algorithms',
];

function InterviewSetupContent() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({
    role: '',
    experienceLevel: '',
    interviewType: '',
    techStack: [],
    questionCount: 5,
  });

  const totalSteps = config.interviewType === 'behavioral' ? 4 : 5;
  const progress = ((step + 1) / totalSteps) * 100;

  const canProceed = () => {
    switch (step) {
      case 0: return config.role.trim().length > 0;
      case 1: return config.experienceLevel !== '';
      case 2: return config.interviewType !== '';
      case 3:
        if (config.interviewType === 'behavioral') return true;
        return config.techStack.length > 0;
      case 4: return true;
      default: return false;
    }
  };

  const toggleTech = (tech) => {
    setConfig(prev => ({
      ...prev,
      techStack: prev.techStack.includes(tech)
        ? prev.techStack.filter(t => t !== tech)
        : [...prev.techStack, tech],
    }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (data.questions) {
        const sessionData = { config, questions: data.questions, timestamp: Date.now() };
        sessionStorage.setItem('voxprep_session', JSON.stringify(sessionData));
        router.push('/session');
      }
    } catch (err) {
      console.error('Failed to generate questions:', err);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step === 2 && config.interviewType === 'behavioral') {
      // Skip tech stack for behavioral
      setStep(Math.min(step + 2, totalSteps - 1));
    } else {
      setStep(Math.min(step + 1, totalSteps - 1));
    }
  };

  const prevStep = () => {
    if (step === 4 && config.interviewType === 'behavioral') {
      setStep(step - 2);
    } else {
      setStep(Math.max(step - 1, 0));
    }
  };

  const isLastStep = () => {
    if (config.interviewType === 'behavioral') return step === 3 || step === 4;
    return step === 4;
  };

  const getQuestionCountStep = () => {
    if (config.interviewType === 'behavioral') return step === 3;
    return step === 4;
  };

  const renderStep = () => {
    // Step 0: Role
    if (step === 0) {
      return (
        <div className="wizard-step animate-fade-in-up">
          <div className="step-header">
            <span className="step-emoji">💼</span>
            <h2 className="step-title">What role are you going for?</h2>
            <p className="step-desc">Type in the job title you want to practice for</p>
          </div>
          <input
            type="text"
            className="input role-input"
            placeholder="e.g., Senior Frontend Engineer"
            value={config.role}
            onChange={e => setConfig({ ...config, role: e.target.value })}
            autoFocus
            onKeyDown={e => e.key === 'Enter' && canProceed() && nextStep()}
          />
          <div className="role-suggestions">
            {['Frontend Engineer', 'Backend Engineer', 'Full Stack Developer', 'DevOps Engineer', 'Data Scientist', 'Product Manager'].map(r => (
              <button key={r} className="role-chip" onClick={() => { setConfig({ ...config, role: r }); }}>
                {r}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // Step 1: Experience
    if (step === 1) {
      return (
        <div className="wizard-step animate-fade-in-up">
          <div className="step-header">
            <span className="step-emoji">📊</span>
            <h2 className="step-title">How experienced are you?</h2>
            <p className="step-desc">We'll adjust the difficulty based on this</p>
          </div>
          <div className="level-grid">
            {EXPERIENCE_LEVELS.map((level, i) => (
              <button
                key={level}
                className={`level-card ${config.experienceLevel === level ? 'active' : ''}`}
                onClick={() => setConfig({ ...config, experienceLevel: level })}
              >
                <span className="level-bar" style={{ width: `${(i + 1) * 20}%` }} />
                <span className="level-name">{level}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // Step 2: Type
    if (step === 2) {
      return (
        <div className="wizard-step animate-fade-in-up">
          <div className="step-header">
            <span className="step-emoji">🎯</span>
            <h2 className="step-title">What kind of interview?</h2>
            <p className="step-desc">Pick the type of questions you want to practice</p>
          </div>
          <div className="type-grid">
            {INTERVIEW_TYPES.map(t => (
              <button
                key={t.id}
                className={`type-card glass-card ${config.interviewType === t.id ? 'active' : ''}`}
                onClick={() => setConfig({ ...config, interviewType: t.id })}
              >
                <span className="type-icon">{t.icon}</span>
                <span className="type-label">{t.label}</span>
                <span className="type-desc">{t.desc}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // Step 3: Tech Stack (skip for behavioral)
    if (step === 3 && config.interviewType !== 'behavioral') {
      return (
        <div className="wizard-step animate-fade-in-up">
          <div className="step-header">
            <span className="step-emoji">🛠️</span>
            <h2 className="step-title">What tech do you work with?</h2>
            <p className="step-desc">Select the ones that matter for your role</p>
          </div>
          <div className="tech-grid">
            {TECH_STACKS.map(tech => (
              <button
                key={tech}
                className={`tech-chip ${config.techStack.includes(tech) ? 'active' : ''}`}
                onClick={() => toggleTech(tech)}
              >
                {tech}
                {config.techStack.includes(tech) && <span className="tech-check">✓</span>}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // Question Count (last step for both)
    return (
      <div className="wizard-step animate-fade-in-up">
        <div className="step-header">
          <span className="step-emoji">📝</span>
          <h2 className="step-title">How many questions?</h2>
          <p className="step-desc">Anywhere from 3 to 10 — your call</p>
        </div>
        <div className="count-section">
          <div className="count-display">
            <span className="count-value">{config.questionCount}</span>
            <span className="count-label">questions</span>
          </div>
          <input
            type="range"
            min="3"
            max="10"
            value={config.questionCount}
            onChange={e => setConfig({ ...config, questionCount: parseInt(e.target.value) })}
            className="count-slider"
          />
          <div className="count-range">
            <span>3</span>
            <span>10</span>
          </div>
        </div>
        <div className="config-summary glass-card">
          <h4 className="summary-title">Quick summary</h4>
          <div className="summary-grid">
            <div className="summary-item"><span className="summary-key">Role</span><span className="summary-val">{config.role}</span></div>
            <div className="summary-item"><span className="summary-key">Level</span><span className="summary-val">{config.experienceLevel}</span></div>
            <div className="summary-item"><span className="summary-key">Type</span><span className="summary-val">{config.interviewType}</span></div>
            {config.techStack.length > 0 && (
              <div className="summary-item"><span className="summary-key">Stack</span><span className="summary-val">{config.techStack.join(', ')}</span></div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="interview-page">
      <div className="wizard-container">
        {/* Progress Bar */}
        <div className="progress-bar-wrap">
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="progress-label">Step {step + 1} of {totalSteps}</span>
        </div>

        {/* Step Content */}
        <div className="wizard-content" key={step}>
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="wizard-nav">
          <button className="btn btn-secondary" onClick={prevStep} disabled={step === 0}>
            ← Back
          </button>
          {isLastStep() || getQuestionCountStep() ? (
            <button
              className="btn btn-primary btn-lg generate-btn"
              onClick={handleGenerate}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="wizard-spinner" />
                  Generating...
                </>
              ) : (
                <>Start Interview</>
              )}
            </button>
          ) : (
            <button className="btn btn-primary" onClick={nextStep} disabled={!canProceed()}>
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InterviewSetup() {
  return (
    <ProtectedRoute>
      <InterviewSetupContent />
    </ProtectedRoute>
  );
}
