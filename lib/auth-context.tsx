"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Role = "school_admin" | "teacher" | "student" | "parent" | "super_admin";
type Session = { name: string; email: string; role: Role } | null;

export type LoginResult =
  | { ok: true }
  | { ok: false; reason: "invalid" }
  | { ok: false; reason: "wrong_portal"; role: Role };

type AuthContextValue = {
  session: Session;
  loaded: boolean;
  login: (email: string, password: string, expectedRole: Role) => LoginResult;
  logout: () => void;
};

export const ROLE_LABEL: Record<Role, string> = {
  school_admin: "school admin",
  teacher: "teacher",
  student: "student",
  parent: "parent",
  super_admin: "super admin",
};

export function loginFailureMessage(result: Exclude<LoginResult, { ok: true }>): string {
  if (result.reason === "wrong_portal") {
    return `That account signs in on the ${ROLE_LABEL[result.role]} page, not this one.`;
  }
  return "That email or password didn't match our records.";
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Demo-mode credentials only. Real auth (JWT + OTP via Supabase) is Phase 5 —
// this exists so every dashboard is fully clickable before that's wired up.
// One shared session across dashboards, same as one real login would give
// a user access scoped to whichever role their account actually has.
const DEMO_USERS: Record<string, { password: string; name: string; role: Role }> = {
  "admin@kinbridgedemoschool.example": { password: "demo1234", name: "Kavitha Nair", role: "school_admin" },
  "rohan.mehta@kinbridgedemoschool.example": { password: "demo1234", name: "Rohan Mehta", role: "teacher" },
  "aisha.rahman@kinbridgedemoschool.example": { password: "demo1234", name: "Aisha Rahman", role: "student" },
  "imran.rahman@kinbridgedemoschool.example": { password: "demo1234", name: "Imran Rahman", role: "parent" },
  "owner@kinbridge.example": { password: "demo1234", name: "Legendbeloved Ops", role: "super_admin" },
};
const STORAGE_KEY = "kinbridge_demo_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setSession(JSON.parse(stored));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoaded(true);
  }, []);

  function login(email: string, password: string, expectedRole: Role): LoginResult {
    const key = email.trim().toLowerCase();
    const match = DEMO_USERS[key];
    if (!match || match.password !== password) return { ok: false, reason: "invalid" };
    if (match.role !== expectedRole) return { ok: false, reason: "wrong_portal", role: match.role };
    const next: Session = { name: match.name, email: key, role: match.role };
    setSession(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return { ok: true };
  }

  function logout() {
    setSession(null);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ session, loaded, login, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
