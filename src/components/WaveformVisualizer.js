'use client';
import { useRef, useEffect } from 'react';

export default function WaveformVisualizer({ isActive, color = '#7c3aed', height = 60, barCount = 40 }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const barsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    if (barsRef.current.length === 0) {
      barsRef.current = Array.from({ length: barCount }, () => ({
        current: 2,
        target: 2,
        velocity: 0,
      }));
    }

    const animate = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);

      const barWidth = (rect.width / barCount) * 0.6;
      const gap = (rect.width / barCount) * 0.4;
      const centerY = rect.height / 2;

      barsRef.current.forEach((bar, i) => {
        if (isActive) {
          const freq = 0.3 + Math.random() * 0.7;
          bar.target = 4 + Math.random() * (rect.height * 0.4) * freq;
        } else {
          bar.target = 2 + Math.sin(Date.now() * 0.002 + i * 0.3) * 2;
        }

        const spring = 0.12;
        const damping = 0.7;
        bar.velocity += (bar.target - bar.current) * spring;
        bar.velocity *= damping;
        bar.current += bar.velocity;

        const x = i * (barWidth + gap) + gap / 2;
        const halfH = bar.current / 2;

        const gradient = ctx.createLinearGradient(x, centerY - halfH, x, centerY + halfH);
        gradient.addColorStop(0, color);
        gradient.addColorStop(0.5, color + 'dd');
        gradient.addColorStop(1, color + '44');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, centerY - halfH, barWidth, bar.current, barWidth / 2);
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isActive, color, barCount]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: `${height}px`,
        display: 'block',
      }}
    />
  );
}
