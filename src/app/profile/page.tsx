"use client";

import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { useTheme } from "@/context/ThemeContext";
import BottomNav from "@/components/BottomNav";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

type AccentColor = "blue" | "purple" | "lime" | "coral";

const accentDots: { value: AccentColor; color: string }[] = [
  { value: "purple", color: "#7C3AED" },
  { value: "blue", color: "#0090ff" },
  { value: "lime", color: "#c8ff00" },
  { value: "coral", color: "#ff6b6b" },
];

export default function ProfilePage() {
  const { user, logout, deleteAccount, updateUser } = useAuth();
  const { profile } = useApp();
  const { theme, accentColor, setTheme, setAccentColor } = useTheme();
  const router = useRouter();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [customPhotoURL, setCustomPhotoURL] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Notification preferences
  const [workoutReminders, setWorkoutReminders] = useState(true);
  const [progressAlerts, setProgressAlerts] = useState(true);
  const [communityUpdates, setCommunityUpdates] = useState(false);

  // Unit preferences
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("cm");

  useEffect(() => {
    if (!user) { router.replace("/auth"); return; }
    const savedPhoto = localStorage.getItem("jefit_custom_photo");
    if (savedPhoto) setCustomPhotoURL(savedPhoto);
    const savedNotifs = JSON.parse(localStorage.getItem("jefit_notifications") || "{}");
    if (savedNotifs.workoutReminders !== undefined) setWorkoutReminders(savedNotifs.workoutReminders);
    if (savedNotifs.progressAlerts !== undefined) setProgressAlerts(savedNotifs.progressAlerts);
    if (savedNotifs.communityUpdates !== undefined) setCommunityUpdates(savedNotifs.communityUpdates);
    const savedUnits = JSON.parse(localStorage.getItem("jefit_units") || "{}");
    if (savedUnits.weight) setWeightUnit(savedUnits.weight);
    if (savedUnits.height) setHeightUnit(savedUnits.height);
  }, [user, router]);

  if (!user) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setCustomPhotoURL(dataUrl);
      localStorage.setItem("jefit_custom_photo", dataUrl);
      updateUser({ photoURL: dataUrl });
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => { logout(); router.push("/auth"); };

  const toggleNotif = (key: string, value: boolean) => {
    const saved = JSON.parse(localStorage.getItem("jefit_notifications") || "{}");
    saved[key] = value;
    localStorage.setItem("jefit_notifications", JSON.stringify(saved));
  };

  const setUnit = (type: "weight" | "height", value: string) => {
    const saved = JSON.parse(localStorage.getItem("jefit_units") || "{}");
    saved[type] = value;
    localStorage.setItem("jefit_units", JSON.stringify(saved));
  };

  const displayPhoto = customPhotoURL || user.photoURL;
  const initials = (user.displayName || "U").split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const isDarkMode = theme !== "amoled"; // simplified toggle

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="ambient-glow" />
      <div className="page-container relative z-10 page-enter">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Header */}
          <motion.div variants={fadeUp} className="flex items-center justify-center mb-8 relative">
            <button onClick={() => router.back()} className="absolute left-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ border: "1px solid rgba(124,58,237,0.2)", background: "rgba(124,58,237,0.06)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <h1 className="text-xl font-bold text-white">Settings</h1>
          </motion.div>

          {/* Profile Card */}
          <motion.div variants={fadeUp} className="flex flex-col items-center text-center mb-8">
            <div className="relative mb-3">
              {displayPhoto ? (
                <img
                  src={displayPhoto}
                  alt={user.displayName}
                  className="w-20 h-20 rounded-full object-cover"
                  style={{ border: "3px solid rgba(124,58,237,0.4)", boxShadow: "0 0 20px rgba(124,58,237,0.2)" }}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{
                  background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                  boxShadow: "0 0 20px rgba(124,58,237,0.3)"
                }}>
                  <span className="text-2xl font-bold text-white">{initials}</span>
                </div>
              )}
              {/* Edit icon */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)", boxShadow: "0 0 12px rgba(124,58,237,0.4)" }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-bold text-white">{user.displayName || profile?.name || "User"}</h2>
              <span className="px-2 py-0.5 rounded text-[9px] font-bold tracking-wider" style={{
                background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                color: "white"
              }}>PRO</span>
            </div>
            <p className="text-white/40 text-xs">{user.email}</p>
          </motion.div>

          {/* VISUALS Section */}
          <motion.div variants={fadeUp} className="mb-6">
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-3 px-1">Visuals</p>
            <div className="settings-group">
              <div className="settings-row">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(124,58,237,0.12)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium" style={{ color: "var(--text-primary, white)" }}>Theme</span>
                </div>
                <div className="flex gap-1.5">
                  {([["light", "☀️"], ["dark", "🌙"], ["midnight", "🌌"], ["amoled", "⚫"]] as const).map(([t, emoji]) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all duration-200"
                      style={{
                        background: theme === t ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)",
                        color: theme === t ? "#A855F7" : "rgba(255,255,255,0.4)",
                        border: theme === t ? "1px solid rgba(124,58,237,0.4)" : "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              <div className="settings-row">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(168,85,247,0.12)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13.5" cy="6.5" r="2.5" /><circle cx="19" cy="13" r="2" /><circle cx="6" cy="12" r="3" /><circle cx="12" cy="19" r="2" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-white">Accent Color</span>
                </div>
                <div className="flex gap-2">
                  {accentDots.map((a) => (
                    <button
                      key={a.value}
                      onClick={() => setAccentColor(a.value)}
                      className="w-6 h-6 rounded-full transition-all duration-200"
                      style={{
                        background: a.color,
                        boxShadow: accentColor === a.value ? `0 0 10px ${a.color}80` : "none",
                        border: accentColor === a.value ? "2px solid white" : "2px solid transparent",
                        transform: accentColor === a.value ? "scale(1.15)" : "scale(1)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* MEASUREMENTS Section */}
          <motion.div variants={fadeUp} className="mb-6">
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-3 px-1">Measurements</p>
            <div className="settings-group">
              <div className="settings-row">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(124,58,237,0.12)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2v20" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-white">Weight Unit</span>
                </div>
                <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid rgba(124,58,237,0.2)" }}>
                  {(["kg", "lbs"] as const).map((u) => (
                    <button
                      key={u}
                      onClick={() => { setWeightUnit(u); setUnit("weight", u); }}
                      className="px-4 py-1.5 text-xs font-semibold uppercase transition-all"
                      style={{
                        background: weightUnit === u ? "rgba(124,58,237,0.8)" : "transparent",
                        color: weightUnit === u ? "white" : "rgba(255,255,255,0.4)",
                      }}
                    >{u}</button>
                  ))}
                </div>
              </div>
              <div className="settings-row">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(124,58,237,0.12)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="2" width="16" height="20" rx="2" /><line x1="8" y1="6" x2="16" y2="6" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-white">Height Unit</span>
                </div>
                <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid rgba(124,58,237,0.2)" }}>
                  {([{ v: "cm", l: "CM" }, { v: "ft", l: "FT/IN" }] as const).map((u) => (
                    <button
                      key={u.v}
                      onClick={() => { setHeightUnit(u.v as "cm" | "ft"); setUnit("height", u.v); }}
                      className="px-4 py-1.5 text-xs font-semibold uppercase transition-all"
                      style={{
                        background: heightUnit === u.v ? "rgba(124,58,237,0.8)" : "transparent",
                        color: heightUnit === u.v ? "white" : "rgba(255,255,255,0.4)",
                      }}
                    >{u.l}</button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* NOTIFICATIONS Section */}
          <motion.div variants={fadeUp} className="mb-6">
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-3 px-1">Notifications</p>
            <div className="settings-group">
              {[
                { key: "workoutReminders", label: "Workout Reminders", desc: "Daily motivational prompts", value: workoutReminders, set: setWorkoutReminders },
                { key: "progressAlerts", label: "Smart Progress Alerts", desc: "AI predictions for weight goals", value: progressAlerts, set: setProgressAlerts },
                { key: "communityUpdates", label: "Community Updates", desc: "New challenges and friend activity", value: communityUpdates, set: setCommunityUpdates },
              ].map((n) => (
                <div key={n.key} className="settings-row">
                  <div>
                    <p className="text-sm font-medium text-white">{n.label}</p>
                    <p className="text-[11px] text-white/30 mt-0.5">{n.desc}</p>
                  </div>
                  <button
                    onClick={() => { n.set(!n.value); toggleNotif(n.key, !n.value); }}
                    className="toggle-switch"
                    data-active={String(n.value)}
                  >
                    <span className="toggle-knob" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Smart Prediction Card */}
          {profile?.targetWeight && (
            <motion.div variants={fadeUp} className="mb-6">
              <div className="rounded-2xl p-5 relative overflow-hidden" style={{
                background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(168,85,247,0.08))",
                border: "1px solid rgba(124,58,237,0.25)"
              }}>
                <div className="absolute top-3 right-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(168,85,247,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <p className="text-[10px] font-bold text-purple-400 uppercase tracking-widest mb-2">Smart Prediction</p>
                <p className="text-sm text-white/70">
                  Based on your activity, you are likely to reach your goal weight by <span className="text-white font-semibold underline decoration-purple-400 underline-offset-2">
                    {(() => {
                      const tl = profile.goalTimeline;
                      if (tl && typeof tl === "object" && tl.end) {
                        return new Date(tl.end).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
                      }
                      return new Date(Date.now() + 12 * 7 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "long", day: "numeric" });
                    })()}
                  </span>.
                </p>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div variants={fadeUp} className="space-y-3 mb-6">
            <motion.button
              onClick={() => setShowLogoutConfirm(true)}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold text-white transition-all"
              style={{ border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Sign Out
            </motion.button>
            <motion.button
              onClick={() => setShowDeleteConfirm(true)}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold text-red-400 transition-all"
              style={{ border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.05)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="9" y1="9" x2="15" y2="15" /><line x1="15" y1="9" x2="9" y2="15" />
              </svg>
              Delete Account
            </motion.button>
          </motion.div>

          {/* Version */}
          <motion.div variants={fadeUp} className="text-center mb-4">
            <p className="text-[10px] text-white/20 uppercase tracking-widest">Version 4.2.0 (Premium Dark Variant)</p>
          </motion.div>

          {/* Logout confirmation modal */}
          <AnimatePresence>
            {showLogoutConfirm && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/60 backdrop-blur-sm"
                onClick={() => setShowLogoutConfirm(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-card p-6 w-full max-w-sm text-center"
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(124,58,237,0.1)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Sign Out?</h3>
                  <p className="text-sm text-white/40 mb-6">You can always sign back in anytime</p>
                  <div className="flex gap-3">
                    <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowLogoutConfirm(false)} className="btn-secondary flex-1 !py-3 text-sm">Cancel</motion.button>
                    <motion.button whileTap={{ scale: 0.97 }} onClick={handleLogout} className="flex-1 py-3 rounded-2xl font-semibold text-sm text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>Sign Out</motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Delete account modal */}
          <AnimatePresence>
            {showDeleteConfirm && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/60 backdrop-blur-sm"
                onClick={() => setShowDeleteConfirm(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-card p-6 w-full max-w-sm text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-red-600/10 flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Delete Account?</h3>
                  <p className="text-sm text-white/40 mb-6">This will permanently delete all your data. This cannot be undone.</p>
                  <div className="flex gap-3">
                    <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowDeleteConfirm(false)} className="btn-secondary flex-1 !py-3 text-sm">Cancel</motion.button>
                    <motion.button whileTap={{ scale: 0.97 }} onClick={deleteAccount} className="flex-1 py-3 rounded-2xl bg-red-600/20 border border-red-600/30 text-red-500 font-semibold text-sm">Delete</motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      <BottomNav />
    </div>
  );
}
