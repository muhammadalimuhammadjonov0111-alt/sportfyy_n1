import React, { createContext, useContext, useState, useEffect } from 'react';
import { ADMIN_STUDENTS } from '../data/mockData';

const USERS_STORAGE_KEY = 'sport_liga_users_v3';
const SESSION_STORAGE_KEY = 'sport_liga_session_v3';

const AuthContext = createContext(null);

export function normalizeName(name = '') {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function normalizeUsername(username = '') {
  return username.trim().toLowerCase().replace(/^@+/, '');
}

const DEFAULT_USERS = [
  {
    id: 1,
    name: 'Jasurbek Karimov',
    username: 'jasurbek',
    email: 'jasurbek@maktab.uz',
    password: '123',
    className: '9-"A"',
    sport: 'Futbol',
    xp: 4920,
    coins: 2400,
    role: 'student',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    name: 'Admin Sport',
    username: 'admin',
    email: 'admin@maktab.uz',
    password: '1qa2ws3ed4rf5tg',
    className: '11-"A"',
    sport: 'Boshqaruv',
    xp: 9990,
    coins: 5000,
    role: 'admin',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  ...ADMIN_STUDENTS.slice(1).map((st, idx) => ({
    id: 10 + idx,
    name: st.name,
    username: st.name.split(' ')[0].toLowerCase() + (idx + 2),
    email: `${st.name.split(' ')[0].toLowerCase()}${idx + 2}@maktab.uz`,
    password: '123',
    className: st.className,
    sport: st.sport,
    xp: 3500 + idx * 320,
    coins: 1000 + idx * 300,
    role: 'student',
    avatar: st.img,
  })),
];

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_USERS;
  } catch {
    return DEFAULT_USERS;
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.id ? parsed : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers);
  const [currentUser, setCurrentUser] = useState(loadSession);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch {
      // ignore storage errors
    }
  }, [users]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [currentUser]);

  function register({ name, username, email, password, className = '9-"A"', sport = 'Futbol' }) {
    const cleanName = (name || '').trim().replace(/\s+/g, ' ');
    const cleanUsername = normalizeUsername(username);
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPassword = (password || '').trim();

    if (!cleanName || cleanName.length < 2) {
      return { ok: false, message: 'Ism-familiyangizni kamida 2 ta harf bilan kiriting!' };
    }
    if (!cleanUsername || cleanUsername.length < 3) {
      return { ok: false, message: 'Login (username) kamida 3 ta belgidan iborat bo‘lsin!' };
    }
    if (!cleanPassword || cleanPassword.length < 3) {
      return { ok: false, message: 'Parol kamida 3 ta belgidan iborat bo‘lsin!' };
    }

    const normName = normalizeName(cleanName);
    if (users.some((u) => normalizeName(u.name) === normName)) {
      return {
        ok: false,
        message: `"${cleanName}" nomli akkaunt allaqachon mavjud! Boshqa ism kiriting yoki tizimga kiring.`,
      };
    }

    if (users.some((u) => normalizeUsername(u.username) === cleanUsername)) {
      return {
        ok: false,
        message: `"${cleanUsername}" logini band! Boshqa login tanlang.`,
      };
    }

    if (cleanEmail && users.some((u) => (u.email || '').toLowerCase() === cleanEmail)) {
      return {
        ok: false,
        message: `"${cleanEmail}" email bilan akkaunt allaqachon ro‘yxatdan o‘tgan!`,
      };
    }

    const newUser = {
      id: Date.now(),
      name: cleanName,
      username: cleanUsername,
      email: cleanEmail || `${cleanUsername}@maktab.uz`,
      password: cleanPassword,
      className: className.trim() || '9-"A"',
      sport: sport.trim() || 'Futbol',
      xp: 100,
      coins: 500,
      role: 'student',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { ok: true, message: 'Ro‘yxatdan muvaffaqiyatli o‘tdingiz!', user: newUser };
  }

  function login({ identifier, password }) {
    const cleanId = (identifier || '').trim();
    const cleanPassword = (password || '').trim();

    if (!cleanId) {
      return { ok: false, message: 'Login, email yoki ismingizni kiriting!' };
    }
    if (!cleanPassword) {
      return { ok: false, message: 'Parolni kiriting!' };
    }

    const normIdLower = cleanId.toLowerCase();
    const normIdUsername = normalizeUsername(cleanId);
    const normIdName = normalizeName(cleanId);

    const foundUser = users.find((u) => {
      const matchUsername = normalizeUsername(u.username) === normIdUsername;
      const matchEmail = (u.email || '').toLowerCase() === normIdLower;
      const matchName = normalizeName(u.name) === normIdName;
      return matchUsername || matchEmail || matchName;
    });

    if (!foundUser) {
      return {
        ok: false,
        message: 'Bunday akkaunt topilmadi! Avval ro‘yxatdan o‘ting yoki loginni tekshiring.',
      };
    }

    if (foundUser.password !== cleanPassword) {
      return {
        ok: false,
        message: 'Parol noto‘g‘ri! Qayta urinib ko‘ring.',
      };
    }

    setCurrentUser(foundUser);
    return { ok: true, message: `Xush kelibsiz, ${foundUser.name}!`, user: foundUser };
  }

  function logout() {
    setCurrentUser(null);
  }

  function updateUserStats({ xpDelta = 0, coinsDelta = 0 }) {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      xp: Math.max(0, (currentUser.xp || 0) + xpDelta),
      coins: Math.max(0, (currentUser.coins || 0) + coinsDelta),
    };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  }

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        isAuthenticated: Boolean(currentUser),
        register,
        login,
        logout,
        updateUserStats,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth faqat AuthProvider ichida ishlatilishi kerak');
  }
  return ctx;
}
