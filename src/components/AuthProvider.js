'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

// --- Utility: SHA-256 hash ---
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// --- Utility: Generate unique ID ---
function generateId() {
  return crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// --- Storage keys ---
const USERS_KEY = 'voxprep_users';
const SESSION_KEY = 'voxprep_session_token';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// --- Provider ---
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    try {
      const session = getSession();
      if (session?.userId) {
        const users = getUsers();
        const found = users.find(u => u.id === session.userId);
        if (found) {
          setUser({ id: found.id, name: found.name, email: found.email, createdAt: found.createdAt });
        } else {
          clearSession();
        }
      }
    } catch (e) {
      console.log('Session restore failed:', e);
      clearSession();
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Signup
  const signup = useCallback(async ({ name, email, password }) => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!trimmedName) return { success: false, error: 'Name is required' };
    if (!trimmedEmail) return { success: false, error: 'Email is required' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) return { success: false, error: 'Invalid email format' };
    if (!password || password.length < 6) return { success: false, error: 'Password must be at least 6 characters' };

    const users = getUsers();
    if (users.find(u => u.email === trimmedEmail)) {
      return { success: false, error: 'An account with this email already exists' };
    }

    const passwordHash = await hashPassword(password);
    const newUser = {
      id: generateId(),
      name: trimmedName,
      email: trimmedEmail,
      passwordHash,
      createdAt: Date.now(),
    };

    users.push(newUser);
    saveUsers(users);

    const session = { userId: newUser.id, token: generateId(), createdAt: Date.now() };
    saveSession(session);

    const safeUser = { id: newUser.id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt };
    setUser(safeUser);

    return { success: true, user: safeUser };
  }, []);

  // Login
  const login = useCallback(async ({ email, password }) => {
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) return { success: false, error: 'Email is required' };
    if (!password) return { success: false, error: 'Password is required' };

    const users = getUsers();
    const found = users.find(u => u.email === trimmedEmail);
    if (!found) {
      return { success: false, error: 'No account found with this email' };
    }

    const passwordHash = await hashPassword(password);
    if (found.passwordHash !== passwordHash) {
      return { success: false, error: 'Incorrect password' };
    }

    const session = { userId: found.id, token: generateId(), createdAt: Date.now() };
    saveSession(session);

    const safeUser = { id: found.id, name: found.name, email: found.email, createdAt: found.createdAt };
    setUser(safeUser);

    return { success: true, user: safeUser };
  }, []);

  // Logout
  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  // Update user profile
  const updateProfile = useCallback(({ name }) => {
    if (!user) return;
    const users = getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx].name = name.trim();
      saveUsers(users);
      setUser(prev => ({ ...prev, name: name.trim() }));
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

export default AuthContext;
