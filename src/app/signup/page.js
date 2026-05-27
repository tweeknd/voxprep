'use client';
import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/AuthProvider';
import './signup.css';

export default function SignupPage() {
  const router = useRouter();
  const { signup, user } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    if (user) router.push('/interview');
  }, [user, router]);

  if (user) return null;

  const passwordStrength = useMemo(() => {
    if (!password) return { level: 0, label: '', className: '' };
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return { level: score, label: 'Weak', className: 'weak' };
    if (score <= 3) return { level: score, label: 'Medium', className: 'medium' };
    return { level: score, label: 'Strong', className: 'strong' };
  }, [password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const result = await signup({ name, email, password });
      if (result.success) {
        router.push('/interview');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-orb auth-orb-3" />
      </div>

      <div className="auth-card glass-card">
        <div className="auth-header">
          <div className="auth-icon">+</div>
          <h1 className="auth-title">Create an account</h1>
          <p className="auth-subtitle">Takes less than a minute</p>
        </div>

        {error && (
          <div className="auth-error">
            <span className="auth-error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label className="auth-label">
              <span className="auth-label-icon"></span> Name
            </label>
            <input
              type="text"
              className="auth-input"
              placeholder="John Doe"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              autoFocus
              autoComplete="name"
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">
              <span className="auth-label-icon"></span> Email
            </label>
            <input
              type="email"
              className="auth-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">
              <span className="auth-label-icon"></span> Password
            </label>
            <input
              type="password"
              className="auth-input"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              autoComplete="new-password"
              required
              minLength={6}
            />
            {password && (
              <>
                <div className="password-strength">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div
                      key={i}
                      className={`password-strength-bar ${i <= passwordStrength.level ? `active ${passwordStrength.className}` : ''}`}
                    />
                  ))}
                </div>
                <span className={`password-strength-text ${passwordStrength.className}`}>
                  {passwordStrength.label}
                </span>
              </>
            )}
          </div>

          <div className="auth-field">
            <label className="auth-label">
              <span className="auth-label-icon"></span> Confirm password
            </label>
            <input
              type="password"
              className={`auth-input ${confirmPassword && password !== confirmPassword ? 'error' : ''}`}
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
              autoComplete="new-password"
              required
            />
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? (
              <>
                <span className="auth-spinner" />
                Creating account...
              </>
            ) : (
              <>Create account →</>
            )}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account?
          <Link href="/login" className="auth-footer-link">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
