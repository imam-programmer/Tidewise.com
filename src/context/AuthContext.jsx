"use client";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "tidewise_users";
const SESSION_KEY = "tidewise_session";

const DEMO_USER = {
  name: "Md. Imam",
  email: "demo@tidewise.app",
  password: "123456",
};

function readUsers() {
  try {
    const saved = JSON.parse(localStorage.getItem(USERS_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Page load hole saved session ferot ana
  useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY));
      if (session) setUser(session);
    } catch {}
    setLoading(false);
  }, []);

  const saveSession = (u) => {
    const safe = { name: u.name, email: u.email }; // password session-e rakhbo na
    localStorage.setItem(SESSION_KEY, JSON.stringify(safe));
    setUser(safe);
  };

  // return: { ok: true } ba { ok: false, error: "..." }
  const signup = (name, email, password) => {
    const users = readUsers();
    console.log(users)
    const exists =
      email === DEMO_USER.email || users.some((u) => u.email === email);
    if (exists) return { ok: false, error: "This email is already registered." };

    const newUser = { name, email, password };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    saveSession(newUser);
    return { ok: true };
  };


  const login = (email, password) => {
    const found = [DEMO_USER, ...readUsers()].find(
      (u) => u.email === email && u.password === password
    );
    if (!found) return { ok: false, error: "Wrong email or password." };
    saveSession(found);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
