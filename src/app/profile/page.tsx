"use client";

import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import BottomNav from "@/components/BottomNav";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { FitnessGoal } from "@/types";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export default function ProfilePage() {
  const { user, logout, deleteAccount, updateUser } = useAuth();
  const { profile, stats, setProfile } = useApp();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Edit form state
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editHeight, setEditHeight] = useState("");
  const [editWeight, setEditWeight] = useState("");
  const [editGoal, setEditGoal] = useState<FitnessGoal>("build_muscle");
  const [customPhotoURL, setCustomPhotoURL] = useState<string | null>(null);

  useEffect(() => {
    if (!user) { router.replace("/auth"); return; }
    if (profile) {
      setEditName(profile.name);
      setEditAge(String(profile.age));
      setEditHeight(String(profile.height));
      setEditWeight(String(profile.weight));
      setEditGoal(profile.fitnessGoal);
    }
    // Load custom photo from localStorage
    const savedPhoto = localStorage.getItem("jefit_custom_photo");
    if (savedPhoto) setCustomPhotoURL(savedPhoto);
  }, [user, profile, router]);

  if (!user) return null;

  const handleSave = () => {
    if (profile) {
      setProfile({
        ...profile,
        name: editName || profile.name,
        age: parseInt(editAge) || profile.age,
        height: parseInt(editHeight) || profile.height,
        weight: parseInt(editWeight) || profile.weight,
        fitnessGoal: editGoal,
      });
      if (editName) updateUser({ displayName: editName });
    }
    setEditing(false);
  };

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

  const handleLogout = () => {
    logout();
    router.push("/auth");
  };

  const displayPhoto = customPhotoURL || user.photoURL;
  const initials = (user.displayName || "U").split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const goalLabel: Record<string, string> = {
    lose_weight: "Lose Weight",
    build_muscle: "Build Muscle",
    maintain_fitness: "Maintain Fitness",
    increase_stamina: "Increase Stamina",
    improve_flexibility: "Improve Flexibility",
  };

  const levelLabel: Record<string, string> = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="ambient-glow" />
      <div className="page-container relative z-10">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Profile header */}
          <motion.div variants={fadeUp} className="flex flex-col items-center text-center mb-8 pt-4">
            <div className="relative mb-4">
              {displayPhoto ? (
                <img
                  src={displayPhoto}
                  alt={user.displayName}
                  className="w-24 h-24 rounded-full object-cover border-2 border-brand-500/30 shadow-glow"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gradient-brand flex items-center justify-center shadow-glow">
                  <span className="text-3xl font-bold text-white">{initials}</span>
                </div>
              )}
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-green-500 border-4 border-surface flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
            </div>
            {editing && (
              <motion.button
                onClick={() => fileInputRef.current?.click()}
                whileTap={{ scale: 0.97 }}
                className="text-xs text-brand-400 mb-2 hover:text-brand-300 transition-colors"
              >
                Change Photo
              </motion.button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <h1 className="text-2xl font-bold text-white">{user.displayName}</h1>
            <p className="text-white/40 text-sm">{user.email}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-gradient-brand text-white text-xs font-semibold shadow-glow/20">
                Premium
              </span>
              {profile && (
                <span className="px-3 py-1 rounded-full bg-white/[0.06] text-white/50 text-xs font-medium border border-white/[0.08]">
                  {levelLabel[profile.experienceLevel]}
                </span>
              )}
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3 mb-6">
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text">{stats.totalWorkouts}</p>
              <p className="text-[10px] text-white/40 mt-1">Workouts</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text-fire">{stats.currentStreak}</p>
              <p className="text-[10px] text-white/40 mt-1">Day Streak</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text-lime">{Math.round(stats.totalMinutes / 60)}h</p>
              <p className="text-[10px] text-white/40 mt-1">Total Time</p>
            </div>
          </motion.div>

          {/* Personal Info */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white">Personal Info</h2>
              <motion.button
                onClick={() => editing ? handleSave() : setEditing(true)}
                whileTap={{ scale: 0.96 }}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 hover:bg-brand-500/20 transition-all"
              >
                {editing ? "Save" : "Edit"}
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {editing ? (
                <motion.div
                  key="edit"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <div>
                    <label className="text-xs text-white/40 mb-1 block">Name</label>
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="input-field !py-3 text-sm" />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs text-white/40 mb-1 block">Age</label>
                      <input type="number" value={editAge} onChange={(e) => setEditAge(e.target.value)} className="input-field !py-3 text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1 block">Height (cm)</label>
                      <input type="number" value={editHeight} onChange={(e) => setEditHeight(e.target.value)} className="input-field !py-3 text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1 block">Weight (kg)</label>
                      <input type="number" value={editWeight} onChange={(e) => setEditWeight(e.target.value)} className="input-field !py-3 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-white/40 mb-1 block">Fitness Goal</label>
                    <select
                      value={editGoal}
                      onChange={(e) => setEditGoal(e.target.value as FitnessGoal)}
                      className="input-field !py-3 text-sm bg-surface-100 text-white"
                    >
                      {Object.entries(goalLabel).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <motion.button whileTap={{ scale: 0.97 }} onClick={() => setEditing(false)} className="text-xs text-white/30 hover:text-white/50 transition-colors">
                    Cancel
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  {[
                    { label: "Name", value: profile?.name || user.displayName },
                    { label: "Age", value: profile ? `${profile.age} years` : "Not set" },
                    { label: "Height", value: profile ? `${profile.height} cm` : "Not set" },
                    { label: "Weight", value: profile ? `${profile.weight} kg` : "Not set" },
                    { label: "Goal", value: profile ? goalLabel[profile.fitnessGoal] : "Not set" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                      <span className="text-sm text-white/40">{item.label}</span>
                      <span className="text-sm font-medium text-white">{item.value}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Subscription card */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-brand rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" /></svg>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Premium Plan</h3>
                  <p className="text-xs text-white/40">All features unlocked</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Unlimited Workouts", "Custom Plans", "Progress Analytics", "Priority Support"].map((f) => (
                  <span key={f} className="text-[10px] px-2 py-1 rounded-full bg-white/[0.06] text-white/50">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Settings/Actions */}
          <motion.div variants={fadeUp} className="glass-card mb-4 overflow-hidden">
            <motion.button whileTap={{ scale: 0.99 }} onClick={() => router.push("/settings/notifications")} className="w-full flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-all border-b border-white/[0.04]">
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0090ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" /></svg>
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-white">Notifications</p>
                <p className="text-xs text-white/30">Manage reminders</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </motion.button>
            <motion.button whileTap={{ scale: 0.99 }} onClick={() => router.push("/settings/goals")} className="w-full flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-all border-b border-white/[0.04]">
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-white">Goals</p>
                <p className="text-xs text-white/30">Update fitness goals</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </motion.button>
            <motion.button whileTap={{ scale: 0.99 }} onClick={() => router.push("/settings/units")} className="w-full flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-all border-b border-white/[0.04]">
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2v20" /><path d="M17 7l-5-5-5 5" /></svg>
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-white">Units</p>
                <p className="text-xs text-white/30">Metric (kg, cm)</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </motion.button>
            <motion.button whileTap={{ scale: 0.99 }} onClick={() => router.push("/settings/appearance")} className="w-full flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-all">
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-white">Appearance</p>
                <p className="text-xs text-white/30">Dark mode</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </motion.button>
          </motion.div>

          {/* Logout */}
          <motion.div variants={fadeUp} className="space-y-3">
            <motion.button
              onClick={() => setShowLogoutConfirm(true)}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400 font-medium text-sm hover:bg-red-500/10 transition-all"
            >
              Sign Out
            </motion.button>
            <motion.button
              onClick={() => setShowDeleteConfirm(true)}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-2xl border border-red-600/30 bg-red-600/5 text-red-500 font-medium text-sm hover:bg-red-600/15 transition-all"
            >
              Delete Account
            </motion.button>
          </motion.div>

          {/* Logout confirmation modal */}
          <AnimatePresence>
            {showLogoutConfirm && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/60 backdrop-blur-sm"
                onClick={() => setShowLogoutConfirm(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-card p-6 w-full max-w-sm text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Sign Out?</h3>
                  <p className="text-sm text-white/40 mb-6">You can always sign back in anytime</p>
                  <div className="flex gap-3">
                    <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowLogoutConfirm(false)} className="btn-secondary flex-1 !py-3 text-sm">
                      Cancel
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.97 }} onClick={handleLogout} className="flex-1 py-3 rounded-2xl bg-red-500/20 border border-red-500/30 text-red-400 font-semibold text-sm hover:bg-red-500/30 transition-all">
                      Sign Out
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Delete Account confirmation modal */}
          <AnimatePresence>
            {showDeleteConfirm && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/60 backdrop-blur-sm"
                onClick={() => setShowDeleteConfirm(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-card p-6 w-full max-w-sm text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-red-600/10 flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Delete Account?</h3>
                  <p className="text-sm text-white/40 mb-6">This will permanently delete all your data, workouts, and progress. This cannot be undone.</p>
                  <div className="flex gap-3">
                    <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowDeleteConfirm(false)} className="btn-secondary flex-1 !py-3 text-sm">
                      Cancel
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.97 }} onClick={deleteAccount} className="flex-1 py-3 rounded-2xl bg-red-600/20 border border-red-600/30 text-red-500 font-semibold text-sm hover:bg-red-600/30 transition-all">
                      Delete Forever
                    </motion.button>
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
