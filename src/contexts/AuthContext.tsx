"use client";

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

type User = { email: string; name?: string } | null;

type AuthContextType = {
  user: User;
  login: (email: string, name?: string) => Promise<void>;
  signup: (email: string, name?: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("auth_user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const persist = (u: User) => {
    setUser(u);
    if (u) localStorage.setItem("auth_user", JSON.stringify(u));
    else localStorage.removeItem("auth_user");
  };

  // Mock APIs for now (replace with Supabase later)
  const login = async (email: string, name?: string) => {
    persist({ email, name });
  };

  const signup = async (email: string, name?: string) => {
    // You could add simple checks here; for demo it’s same as login
    persist({ email, name });
  };

  const logout = () => {
    persist(null);
  };

  const value = useMemo(() => ({ user, login, signup, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
