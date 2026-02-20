"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSession, signIn as nextAuthSignIn, signOut as nextAuthSignOut } from "next-auth/react";

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  provider: "email" | "google" | "apple";
  createdAt: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  logout: () => void;
  deleteAccount: () => void;
  updateUser: (updates: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { data: session, status } = useSession();

  // Sync NextAuth session → AuthUser state
  useEffect(() => {
    if (status === "loading") return;

    if (session?.user) {
      // User is signed in via OAuth (Google / Apple)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sessionUser = session.user as any;
      const oauthUser: AuthUser = {
        id: sessionUser.id ?? session.user.email ?? crypto.randomUUID(),
        email: session.user.email ?? "",
        displayName: session.user.name ?? "User",
        photoURL: session.user.image ?? null,
        provider: sessionUser.provider === "apple" ? "apple" : "google",
        createdAt: new Date().toISOString(),
      };
      setUser(oauthUser);
      localStorage.setItem("jefit_auth_user", JSON.stringify(oauthUser));
    } else {
      // No OAuth session — check for locally stored email/password user
      try {
        const saved = localStorage.getItem("jefit_auth_user");
        if (saved) {
          const parsed = JSON.parse(saved) as AuthUser;
          // Only restore if it was an email-based login (not stale OAuth)
          if (parsed.provider === "email") {
            setUser(parsed);
          } else {
            // OAuth session expired — clear stale local data
            localStorage.removeItem("jefit_auth_user");
            setUser(null);
          }
        }
      } catch {
        // ignore parse errors
      }
    }
    setIsLoading(false);
  }, [session, status]);

  const persistUser = (u: AuthUser) => {
    setUser(u);
    localStorage.setItem("jefit_auth_user", JSON.stringify(u));
  };

  // Email/password login (still mock — no backend for this)
  const login = async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 1200));
    const existing = localStorage.getItem("jefit_auth_user_data_" + email);
    if (existing) {
      const u = JSON.parse(existing) as AuthUser;
      persistUser(u);
    } else {
      const u: AuthUser = {
        id: crypto.randomUUID(),
        email,
        displayName: email.split("@")[0],
        photoURL: null,
        provider: "email",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("jefit_auth_user_data_" + email, JSON.stringify(u));
      persistUser(u);
    }
  };

  // Email/password signup (still mock — no backend for this)
  const signup = async (name: string, email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 1200));
    const u: AuthUser = {
      id: crypto.randomUUID(),
      email,
      displayName: name,
      photoURL: null,
      provider: "email",
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("jefit_auth_user_data_" + email, JSON.stringify(u));
    persistUser(u);
  };

  // Real Google OAuth login — force account selection every time
  const loginWithGoogle = async () => {
    await nextAuthSignIn("google", { callbackUrl: "/onboarding" });
  };

  // Real Apple OAuth login
  const loginWithApple = async () => {
    await nextAuthSignIn("apple", { callbackUrl: "/onboarding" });
  };

  const forgotPassword = async (_email: string) => {
    await new Promise((r) => setTimeout(r, 1000));
  };

  const logout = () => {
    setUser(null);
    // Clear ALL jefit data from localStorage
    const keysToRemove = Object.keys(localStorage).filter(k => k.startsWith("jefit_"));
    keysToRemove.forEach(k => localStorage.removeItem(k));
    // Sign out of NextAuth (clears OAuth session)
    nextAuthSignOut({ callbackUrl: "/auth" });
  };

  // Delete all user data and sign out completely
  const deleteAccount = () => {
    setUser(null);
    // Clear everything from localStorage
    const keysToRemove = Object.keys(localStorage).filter(k => k.startsWith("jefit_"));
    keysToRemove.forEach(k => localStorage.removeItem(k));
    localStorage.removeItem("jefit_auth_user");
    // Sign out
    nextAuthSignOut({ callbackUrl: "/auth" });
  };

  const updateUser = (updates: Partial<AuthUser>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    persistUser(updated);
    if (user.email) {
      localStorage.setItem("jefit_auth_user_data_" + user.email, JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, loginWithGoogle, loginWithApple, forgotPassword, logout, deleteAccount, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
