"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import Image from "next/image";

type AuthView = "login" | "signup" | "forgot";

export default function AuthPage() {
  const [view, setView] = useState<AuthView>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, signup, loginWithGoogle, loginWithApple, forgotPassword } = useAuth();
  const { isOnboarded } = useApp();
  const router = useRouter();
  const { status } = useSession();

  // Redirect based on onboarding status when already authenticated
  useEffect(() => {
    if (status === "authenticated") {
      router.replace(isOnboarded ? "/dashboard" : "/onboarding");
    }
  }, [status, router, isOnboarded]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (view === "login") {
        if (!email || !password) { setError("Please fill in all fields"); setLoading(false); return; }
        await login(email, password);
        // Check if user already completed onboarding
        router.push(isOnboarded ? "/dashboard" : "/onboarding");
      } else if (view === "signup") {
        if (!name || !email || !password) { setError("Please fill in all fields"); setLoading(false); return; }
        if (password.length < 6) { setError("Password must be at least 6 characters"); setLoading(false); return; }
        await signup(name, email, password);
        router.push("/onboarding");
      } else if (view === "forgot") {
        if (!email) { setError("Please enter your email"); setLoading(false); return; }
        await forgotPassword(email);
        setSuccessMsg("Password reset link sent to your email");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(message);
    }
    setLoading(false);
  };

  const handleSocial = async (provider: "google" | "apple") => {
    setError("");
    setLoading(true);
    try {
      if (provider === "google") await loginWithGoogle();
      else await loginWithApple();
      // NextAuth handles the redirect via callbackUrl — no manual router.push needed
    } catch {
      setError("Social login failed. Please try again.");
      setLoading(false);
    }
  };

  const switchView = (v: AuthView) => {
    setError("");
    setSuccessMsg("");
    setView(v);
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-5 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, -20, 0], y: [0, -40, 20, 0], scale: [1, 1.2, 0.9, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brand-600/20 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -30, 20, 0], y: [0, 30, -30, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-purple-600/20 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 20, -10, 0], y: [0, -20, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-cyan-600/10 blur-[100px]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-brand flex items-center justify-center mx-auto mb-4 shadow-glow overflow-hidden">
            <Image src="/jefit-logo.png" alt="JEFIT" width={80} height={80} className="object-cover" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">JEFIT</h1>
          <p className="text-white/40 text-sm mt-1">Your premium fitness companion</p>
        </motion.div>

        {/* Auth card */}
        <div className="glass-card p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, x: view === "forgot" ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: view === "forgot" ? 20 : -20 }}
              transition={{ duration: 0.25 }}
            >
              {/* Title */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {view === "login" ? "Welcome Back" : view === "signup" ? "Create Account" : "Reset Password"}
                </h2>
                <p className="text-white/40 text-sm mt-1">
                  {view === "login"
                    ? "Sign in to continue your fitness journey"
                    : view === "signup"
                      ? "Start your transformation today"
                      : "We'll send you a reset link"}
                </p>
              </div>

              {/* Social buttons (login/signup only) */}
              {view !== "forgot" && (
                <div className="space-y-3 mb-6">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSocial("google")}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.04] text-white font-medium transition-all hover:bg-white/[0.08] hover:border-white/[0.15] disabled:opacity-50"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSocial("apple")}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.04] text-white font-medium transition-all hover:bg-white/[0.08] hover:border-white/[0.15] disabled:opacity-50"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    Continue with Apple
                  </motion.button>

                  {/* Divider */}
                  <div className="flex items-center gap-4 py-2">
                    <div className="flex-1 h-px bg-white/[0.08]" />
                    <span className="text-xs text-white/30 font-medium">OR</span>
                    <div className="flex-1 h-px bg-white/[0.08]" />
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {view === "signup" && (
                  <div>
                    <label className="text-xs text-white/50 font-medium mb-1.5 block">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="input-field !py-3.5"
                      autoComplete="name"
                    />
                  </div>
                )}

                <div>
                  <label className="text-xs text-white/50 font-medium mb-1.5 block">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input-field !py-3.5"
                    autoComplete="email"
                  />
                </div>

                {view !== "forgot" && (
                  <div>
                    <label className="text-xs text-white/50 font-medium mb-1.5 block">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="input-field !py-3.5 !pr-12"
                        autoComplete={view === "login" ? "current-password" : "new-password"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                      >
                        {showPassword ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {view === "login" && (
                  <div className="flex justify-end">
                    <button type="button" onClick={() => switchView("forgot")} className="text-xs text-brand-400 hover:text-brand-300 transition-colors font-medium">
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3"
                    >
                      <p className="text-sm text-red-400">{error}</p>
                    </motion.div>
                  )}
                  {successMsg && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-xl bg-green-500/10 border border-green-500/20 px-4 py-3"
                    >
                      <p className="text-sm text-green-400">{successMsg}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full !py-4 flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      {view === "login" ? "Sign In" : view === "signup" ? "Create Account" : "Send Reset Link"}
                    </>
                  )}
                </motion.button>
              </form>

              {/* Footer links */}
              <div className="mt-6 text-center">
                {view === "login" && (
                  <p className="text-sm text-white/40">
                    Don&apos;t have an account?{" "}
                    <button onClick={() => switchView("signup")} className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
                      Sign Up
                    </button>
                  </p>
                )}
                {view === "signup" && (
                  <p className="text-sm text-white/40">
                    Already have an account?{" "}
                    <button onClick={() => switchView("login")} className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
                      Sign In
                    </button>
                  </p>
                )}
                {view === "forgot" && (
                  <button onClick={() => switchView("login")} className="text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors">
                    Back to Sign In
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="text-center text-[11px] text-white/20 mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}
