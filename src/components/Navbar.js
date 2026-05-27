'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from './AuthProvider';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
    logout();
    router.push('/');
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    ...(user ? [
      { href: '/interview', label: 'Start Interview' },
      { href: '/history', label: 'History' },
    ] : []),
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link href="/" className="navbar-logo">
          <span className="logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="14" fill="url(#logoGrad)" />
              <path d="M9 18L14 8L19 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10.5 15H17.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28">
                  <stop stopColor="#7c3aed" />
                  <stop offset="1" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="logo-text">VoxPrep</span>
        </Link>

        <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`navbar-link ${pathname === link.href ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {user ? (
            /* Logged-in state */
            <div className="navbar-user" ref={dropdownRef}>
              <button
                className="navbar-user-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-label="User menu"
              >
                <span className="navbar-avatar">{getInitials(user.name)}</span>
                <span className="navbar-username">{user.name.split(' ')[0]}</span>
                <span className="navbar-chevron">{dropdownOpen ? '▲' : '▼'}</span>
              </button>

              {dropdownOpen && (
                <div className="navbar-dropdown">
                  <div className="dropdown-header">
                    <div className="dropdown-avatar">{getInitials(user.name)}</div>
                    <div className="dropdown-info">
                      <span className="dropdown-name">{user.name}</span>
                      <span className="dropdown-email">{user.email}</span>
                    </div>
                  </div>
                  <div className="dropdown-divider" />
                  <Link
                    href="/history"
                    className="dropdown-item"
                    onClick={() => { setDropdownOpen(false); setMobileOpen(false); }}
                  >
                    <span></span> Interview History
                  </Link>
                  <Link
                    href="/interview"
                    className="dropdown-item"
                    onClick={() => { setDropdownOpen(false); setMobileOpen(false); }}
                  >
                    <span></span> New Interview
                  </Link>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item dropdown-logout" onClick={handleLogout}>
                    <span></span> Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Logged-out state */
            <>
              <Link
                href="/login"
                className="navbar-link"
                onClick={() => setMobileOpen(false)}
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="btn btn-primary navbar-cta"
                onClick={() => setMobileOpen(false)}
              >
                Sign Up Free
              </Link>
            </>
          )}
        </div>

        <button
          className="navbar-hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
          <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
          <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
        </button>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(6, 6, 14, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.35rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .logo-text {
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: var(--space-xl);
        }

        .navbar-link {
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--text-secondary);
          transition: color var(--transition-base);
          position: relative;
        }

        .navbar-link:hover,
        .navbar-link.active {
          color: var(--text-primary);
        }

        .navbar-link.active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--gradient-primary);
          border-radius: 1px;
        }

        .navbar-cta {
          padding: 0.5rem 1.25rem;
          font-size: var(--font-size-sm);
        }

        /* User menu */
        .navbar-user {
          position: relative;
        }

        .navbar-user-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 12px 4px 4px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-subtle);
          background: var(--bg-tertiary);
          cursor: pointer;
          transition: all var(--transition-base);
        }

        .navbar-user-btn:hover {
          border-color: var(--border-medium);
          background: var(--bg-card-hover);
        }

        .navbar-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .navbar-username {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--text-primary);
          max-width: 100px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .navbar-chevron {
          font-size: 0.55rem;
          color: var(--text-muted);
          transition: transform var(--transition-base);
        }

        /* Dropdown */
        .navbar-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 260px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          animation: scaleIn 0.2s ease;
          z-index: 1001;
        }

        .dropdown-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
        }

        .dropdown-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .dropdown-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .dropdown-name {
          font-size: var(--font-size-sm);
          font-weight: 700;
          color: var(--text-primary);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .dropdown-email {
          font-size: var(--font-size-xs);
          color: var(--text-muted);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .dropdown-divider {
          height: 1px;
          background: var(--border-subtle);
          margin: 0;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          transition: all var(--transition-base);
          cursor: pointer;
          width: 100%;
          text-align: left;
        }

        .dropdown-item:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .dropdown-logout {
          color: var(--accent-rose);
        }

        .dropdown-logout:hover {
          background: rgba(244, 63, 94, 0.1);
          color: var(--accent-rose);
        }

        /* Hamburger */
        .navbar-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          padding: 4px;
        }

        .hamburger-line {
          width: 24px;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: all var(--transition-base);
        }

        .hamburger-line.open:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }
        .hamburger-line.open:nth-child(2) {
          opacity: 0;
        }
        .hamburger-line.open:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        @media (max-width: 768px) {
          .navbar-hamburger {
            display: flex;
          }

          .navbar-links {
            position: fixed;
            top: 72px;
            left: 0;
            right: 0;
            flex-direction: column;
            background: rgba(6, 6, 14, 0.95);
            backdrop-filter: blur(20px);
            padding: var(--space-xl);
            gap: var(--space-lg);
            transform: translateY(-100%);
            opacity: 0;
            pointer-events: none;
            transition: all var(--transition-slow);
            border-bottom: 1px solid var(--glass-border);
          }

          .navbar-links.open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }

          .navbar-username {
            display: none;
          }

          .navbar-dropdown {
            position: fixed;
            top: auto;
            right: var(--space-md);
            left: var(--space-md);
            width: auto;
          }
        }
      `}</style>
    </nav>
  );
}
