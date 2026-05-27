'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/AuthProvider';
import './login.css';

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    if (user) router.push('/interview');
  }, [user, router]);

  if (user) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login({ email, password });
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
          <div className="auth-icon">→</div>
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to pick up where you left off</p>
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
              <span className="auth-label-icon"></span> Email
            </label>
            <input
              type="email"
              className={`auth-input ${error ? 'error' : ''}`}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              autoFocus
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
              className={`auth-input ${error ? 'error' : ''}`}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? (
              <>
                <span className="auth-spinner" />
                Signing in...
              </>
            ) : (
              <>Sign In →</>
            )}
          </button>
        </form>

        <div className="auth-footer">
          Don&apos;t have an account?
          <Link href="/signup" className="auth-footer-link">Create one</Link>
        </div>

        <div className="auth-features">
          <div className="auth-feature">
            <span className="auth-feature-icon">✓</span>
            <span>Your history saves automatically</span>
          </div>
          <div className="auth-feature">
            <span className="auth-feature-icon">✓</span>
            <span>Track how you improve over time</span>
          </div>
          <div className="auth-feature">
            <span className="auth-feature-icon">✓</span>
            <span>Personalized to your role and stack</span>
          </div>
        </div>
      </div>
    </div>
  );
}
