'use client';
import { useEffect, useState } from 'react';
import './CategoryBar.css';

export default function CategoryBar({ label, score, maxScore = 100, icon, delay = 0 }) {
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const percentage = ((score || 0) / maxScore) * 100;

  const getColor = (p) => {
    if (p >= 80) return { bar: 'linear-gradient(90deg, #10b981, #06b6d4)', text: '#10b981' };
    if (p >= 60) return { bar: 'linear-gradient(90deg, #06b6d4, #7c3aed)', text: '#06b6d4' };
    if (p >= 40) return { bar: 'linear-gradient(90deg, #f59e0b, #f97316)', text: '#f59e0b' };
    return { bar: 'linear-gradient(90deg, #f43f5e, #e11d48)', text: '#f43f5e' };
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedWidth(percentage);
    }, 300 + delay);
    return () => clearTimeout(timer);
  }, [percentage, delay]);

  const colors = getColor(percentage);

  return (
    <div className="category-bar">
      <div className="category-bar-header">
        <div className="category-bar-label">
          {icon && <span className="category-bar-icon">{icon}</span>}
          <span>{label}</span>
        </div>
        <span className="category-bar-score" style={{ color: colors.text }}>
          {score || 0}<span className="category-bar-max">/{maxScore}</span>
        </span>
      </div>
      <div className="category-bar-track">
        <div
          className="category-bar-fill"
          style={{
            width: `${animatedWidth}%`,
            background: colors.bar,
          }}
        />
      </div>
    </div>
  );
}
