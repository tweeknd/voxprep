'use client';
import { useEffect, useState } from 'react';
import './CircularProgress.css';

export default function CircularProgress({ score, size = 200, strokeWidth = 10, duration = 1500 }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  const getColor = (s) => {
    if (s >= 80) return '#10b981';
    if (s >= 60) return '#06b6d4';
    if (s >= 40) return '#f59e0b';
    return '#f43f5e';
  };

  const getGrade = (s) => {
    if (s >= 90) return 'Nailed it';
    if (s >= 80) return 'Solid';
    if (s >= 70) return 'Not bad';
    if (s >= 60) return 'Getting there';
    if (s >= 40) return 'Work in progress';
    return 'Keep going';
  };

  useEffect(() => {
    let start = null;
    let raf;
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * (score || 0)));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [score, duration]);

  const color = getColor(animatedScore);

  return (
    <div className="circular-progress-wrapper">
      <svg width={size} height={size} className="circular-progress-svg">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={color + '88'} />
          </linearGradient>
        </defs>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(124, 58, 237, 0.1)"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          filter="url(#glow)"
          style={{ transition: 'stroke-dashoffset 0.1s ease' }}
        />
      </svg>
      <div className="circular-progress-content">
        <span className="circular-progress-score" style={{ color }}>
          {animatedScore}
        </span>
        <span className="circular-progress-label">/ 100</span>
        <span className="circular-progress-grade" style={{ color }}>
          {getGrade(animatedScore)}
        </span>
      </div>
    </div>
  );
}
