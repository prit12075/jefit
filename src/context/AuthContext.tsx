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

const USER_KEY = "jefit_auth_user";
const SESSION_KEY = "jefit_auth_session";
const credentialsKey = (email: string) => `jefit_auth_credentials_${email.toLowerCase()}`;

type StoredCredentials = {
  user: AuthUser;
  salt: string;
  passwordHash: string;
};

async function hashPassword(password: string, salt: string): Promise<string> {
  const payload = `${salt}:${password}`;
  const encoded = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

const createSalt = () => crypto.randomUUID();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { data: session, status } = useSession();

  const setSessionToken = () => {
    sessionStorage.setItem(SESSION_KEY, crypto.randomUUID());
  };

  const clearSessionToken = () => {
    sessionStorage.removeItem(SESSION_KEY);
  };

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
      localStorage.setItem(USER_KEY, JSON.stringify(oauthUser));
      setSessionToken();
    } else {
      // No OAuth session — restore only if a valid local session exists
      try {
        const saved = localStorage.getItem(USER_KEY);
        const sessionToken = sessionStorage.getItem(SESSION_KEY);
        if (saved && sessionToken) {
          const parsed = JSON.parse(saved) as AuthUser;
          if (parsed.provider === "email") {
            setUser(parsed);
          } else {
            localStorage.removeItem(USER_KEY);
            clearSessionToken();
            setUser(null);
          }
        } else if (saved || sessionToken) {
          localStorage.removeItem(USER_KEY);
          clearSessionToken();
          setUser(null);
        }
      } catch {
        localStorage.removeItem(USER_KEY);
        clearSessionToken();
      }
    }
    setIsLoading(false);
  }, [session, status]);

  const persistUser = (u: AuthUser) => {
    setUser(u);
    localStorage.setItem(USER_KEY, JSON.stringify(u));
    setSessionToken();
  };

  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 1200));
    const normalizedEmail = email.toLowerCase();
    const storedRaw = localStorage.getItem(credentialsKey(normalizedEmail));
    if (!storedRaw) {
      throw new Error("No account found for this email.");
    }

    const stored = JSON.parse(storedRaw) as StoredCredentials;
    const incomingHash = await hashPassword(password, stored.salt);
    if (incomingHash !== stored.passwordHash) {
      throw new Error("Incorrect password. Please try again.");
    }

    persistUser(stored.user);
  };

  const signup = async (name: string, email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 1200));
    const normalizedEmail = email.toLowerCase();
    const existing = localStorage.getItem(credentialsKey(normalizedEmail));
    if (existing) {
      throw new Error("An account already exists with this email.");
    }

    const u: AuthUser = {
      id: crypto.randomUUID(),
      email: normalizedEmail,
      displayName: name,
      photoURL: null,
      provider: "email",
      createdAt: new Date().toISOString(),
    };

    const salt = createSalt();
    const passwordHash = await hashPassword(password, salt);
    const payload: StoredCredentials = { user: u, salt, passwordHash };
    localStorage.setItem(credentialsKey(normalizedEmail), JSON.stringify(payload));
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
    clearSessionToken();
    // Clear ALL jefit data from localStorage
    const keysToRemove = Object.keys(localStorage).filter(k => k.startsWith("jefit_"));
    keysToRemove.forEach(k => localStorage.removeItem(k));
    // Sign out of NextAuth (clears OAuth session)
    nextAuthSignOut({ callbackUrl: "/auth" });
  };

  // Delete all user data and sign out completely
  const deleteAccount = () => {
    setUser(null);
    clearSessionToken();
    // Clear everything from localStorage
    const keysToRemove = Object.keys(localStorage).filter(k => k.startsWith("jefit_"));
    keysToRemove.forEach(k => localStorage.removeItem(k));
    localStorage.removeItem(USER_KEY);
    // Sign out
    nextAuthSignOut({ callbackUrl: "/auth" });
  };

  const updateUser = (updates: Partial<AuthUser>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    persistUser(updated);
    if (user.email && user.provider === "email") {
      const existingRaw = localStorage.getItem(credentialsKey(user.email));
      if (existingRaw) {
        const existing = JSON.parse(existingRaw) as StoredCredentials;
        localStorage.setItem(credentialsKey(user.email), JSON.stringify({ ...existing, user: updated }));
      }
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
