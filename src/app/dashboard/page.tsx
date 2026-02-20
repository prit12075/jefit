"use client";

import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";
import BottomNav from "@/components/BottomNav";
import CalendarTracker from "@/components/CalendarTracker";
import ProgressProjectionChart from "@/components/ProgressProjectionChart";
import { DashboardSkeleton } from "@/components/ui/Skeleton";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function DashboardPage() {
  const { profile, stats, weeklyPlan, generatePlan } = useApp();
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { router.replace("/auth"); return; }
    if (!profile) { router.replace("/onboarding"); return; }
    if (!weeklyPlan) generatePlan();
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [profile, weeklyPlan, generatePlan, router, user]);

  if (!user || !profile) return null;

  if (loading) {
    return (
      <div className="min-h-screen" style={{ background: "var(--background)" }}>
        <div className="ambient-glow" />
        <DashboardSkeleton />
        <BottomNav />
      </div>
    );
  }

  const todayIndex = new Date().getDay();
  const dayMap = [6, 0, 1, 2, 3, 4, 5];
  const todayPlanIndex = dayMap[todayIndex];
  const todayPlan = weeklyPlan?.days[todayPlanIndex];
  const firstName = (user.displayName || profile.name || "").split(" ")[0];

  const getWorkoutThumbnail = () => {
    if (!todayPlan || todayPlan.isRestDay) return null;
    const videoUrl = todayPlan.exercises[0]?.exercise?.videoUrl;
    if (videoUrl) {
      const match = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      if (match) return `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`;
    }
    return null;
  };

  const totalSets = todayPlan?.exercises.reduce((s, e) => s + e.sets, 0) || 0;
  const avgReps = todayPlan?.exercises.length
    ? Math.round(todayPlan.exercises.reduce((s, e) => s + parseInt(String(e.reps) || "10", 10), 0) / todayPlan.exercises.length)
    : 0;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="ambient-glow" />
      <div className="page-container relative z-10 page-enter">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Header */}
          <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              {user.photoURL ? (
                <div className="relative">
                  <img src={user.photoURL} alt={user.displayName} className="w-12 h-12 rounded-full object-cover" style={{ border: "2px solid rgba(124,58,237,0.4)" }} referrerPolicy="no-referrer" />
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-green-500 border-2" style={{ borderColor: "var(--background)" }} />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)", boxShadow: "0 0 16px rgba(124,58,237,0.4)" }}>
                  <span className="text-lg font-bold text-white">{(firstName || "U").charAt(0).toUpperCase()}</span>
                </div>
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f44b/512.gif" alt="wave" className="w-5 h-5" />
                  <p className="text-white/40 text-xs font-medium">Welcome back</p>
                </div>
                <h1 className="text-xl font-bold text-white">Hello, {firstName}</h1>
              </div>
            </div>
            <button className="w-10 h-10 rounded-xl flex items-center justify-center relative" style={{ border: "1px solid rgba(124,58,237,0.2)", background: "rgba(124,58,237,0.06)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(168,85,247,0.7)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
            </button>
          </motion.div>

          {/* Stat Cards */}
          <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "STEPS", value: (stats.totalWorkouts * 2200).toLocaleString(), icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>, bg: "rgba(168,85,247,0.15)" },
              { label: "BURNED", value: stats.totalCaloriesBurned.toLocaleString(), icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2"><path d="M12 2c0 4-4 6-4 10a4 4 0 008 0c0-4-4-6-4-10z" /></svg>, bg: "rgba(34,197,94,0.15)" },
              { label: "ACTIVE", value: `${stats.totalMinutes}m`, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>, bg: "rgba(59,130,246,0.15)" },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2" style={{ background: s.bg }}>{s.icon}</div>
                <p className="text-[10px] font-semibold text-white/40 tracking-widest mb-1">{s.label}</p>
                <p className="text-lg font-bold text-white">{s.value}</p>
              </div>
            ))}
          </motion.div>

          {/* Smart Prediction */}
          {profile.goalTimeline && profile.targetWeight && (
            <motion.div variants={fadeUp} className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                  <h2 className="text-lg font-bold text-white">Smart Prediction</h2>
                </div>
                <span className="text-[10px] px-3 py-1 rounded-full font-semibold" style={{ background: "rgba(34,197,94,0.15)", color: "#22C55E", border: "1px solid rgba(34,197,94,0.25)" }}>On Track</span>
              </div>
              <div className="glass-card p-5">
                <p className="text-white/40 text-xs mb-1">Target Weight Change</p>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-3xl font-bold text-white">
                    {profile.targetWeight ? `${(profile.weight || 70) - profile.targetWeight > 0 ? "-" : "+"}${Math.abs((profile.weight || 70) - profile.targetWeight).toFixed(1)}kg` : "—"}
                  </span>
                  <span className="text-xs text-white/40">expected in {(() => {
                    const tl = profile.goalTimeline;
                    if (tl && typeof tl === "object" && tl.start && tl.end) {
                      const weeks = Math.max(1, Math.round((new Date(tl.end).getTime() - new Date(tl.start).getTime()) / (7 * 24 * 60 * 60 * 1000)));
                      return weeks;
                    }
                    return 12;
                  })()} weeks</span>
                </div>
                <ProgressProjectionChart profile={profile} progressHistory={stats.progressHistory} compact />
              </div>
            </motion.div>
          )}

          {/* Today's Workout */}
          <motion.div variants={fadeUp} className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2"><path d="M12 2c0 4-4 6-4 10a4 4 0 008 0c0-4-4-6-4-10z" /></svg>
              <h2 className="text-lg font-bold text-white">Today&apos;s Workout</h2>
            </div>
            {todayPlan && !todayPlan.isRestDay ? (
              <Link href="/workout-session" className="block">
                <motion.div whileTap={{ scale: 0.98 }} className="glass-card-purple overflow-hidden relative">
                  <div className="relative h-48 overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(13,10,31,0.9))" }}>
                    {getWorkoutThumbnail() ? (
                      <img src={getWorkoutThumbnail()!} alt="Workout" className="w-full h-full object-cover" style={{ filter: "brightness(0.5)" }} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(168,85,247,0.3)" strokeWidth="1.5"><path d="M17.5 4.5c1 0 2 1 2 2v11c0 1-1 2-2 2" /><path d="M6.5 4.5c-1 0-2 1-2 2v11c0 1 1 2 2 2" /><path d="M20.5 7.5c.5 0 1 .5 1 1v7c0 .5-.5 1-1 1" /><path d="M3.5 7.5c-.5 0-1 .5-1 1v7c0 .5.5 1 1 1" /><line x1="6.5" y1="12" x2="17.5" y2="12" /></svg>
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1" style={{ background: "rgba(34,197,94,0.2)", color: "#22C55E", backdropFilter: "blur(8px)" }}>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />{profile.experienceLevel || "Intermediate"}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1" style={{ background: "rgba(124,58,237,0.2)", color: "#A855F7", backdropFilter: "blur(8px)" }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>45 min
                      </span>
                    </div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)", boxShadow: "0 0 20px rgba(124,58,237,0.5)" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                    </motion.div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white mb-1">{todayPlan.label}</h3>
                    <p className="text-white/40 text-xs mb-4">Targeting {todayPlan.exercises.slice(0, 3).map(e => e.exercise.category).filter((v, i, a) => a.indexOf(v) === i).join(", ")}</p>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ border: "1px solid rgba(124,58,237,0.15)", background: "rgba(124,58,237,0.04)" }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(168,85,247,0.15)" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
                        </div>
                        <div><p className="text-[10px] text-white/40 uppercase tracking-wider">Sets</p><p className="text-sm font-bold text-white">{totalSets} Sets</p></div>
                      </div>
                      <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ border: "1px solid rgba(124,58,237,0.15)", background: "rgba(124,58,237,0.04)" }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(168,85,247,0.15)" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
                        </div>
                        <div><p className="text-[10px] text-white/40 uppercase tracking-wider">Reps</p><p className="text-sm font-bold text-white">{avgReps} Reps</p></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">Session Progress</p>
                        <p className="text-xs font-bold" style={{ color: "#A855F7" }}>0%</p>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: "0%", background: "linear-gradient(90deg, #7C3AED, #A855F7)" }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ) : (
              <div className="glass-card p-6 text-center">
                <div className="text-4xl mb-3">😴</div>
                <h3 className="text-lg font-semibold text-white mb-1">Rest Day</h3>
                <p className="text-white/40 text-sm">Recovery is just as important as training. Take it easy today!</p>
              </div>
            )}
          </motion.div>

          {/* Calendar */}
          <motion.div variants={fadeUp} className="mb-6">
            <h2 className="section-title mb-4">Activity Calendar</h2>
            <CalendarTracker progressHistory={stats.progressHistory} currentStreak={stats.currentStreak} />
          </motion.div>

          {/* Weekly Overview */}
          {weeklyPlan && (
            <motion.div variants={fadeUp}>
              <h2 className="section-title mb-4">This Week</h2>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {weeklyPlan.days.map((day, i) => {
                  const isToday = i === todayPlanIndex;
                  return (
                    <motion.div key={day.day} whileTap={{ scale: 0.95 }} className={`flex-shrink-0 w-16 py-3 rounded-2xl text-center transition-all ${isToday ? "glass-card-purple" : "border border-white/[0.06] bg-white/[0.03]"}`}>
                      <div className={`text-[10px] font-medium ${isToday ? "text-purple-400" : "text-white/30"}`}>{day.day.slice(0, 3)}</div>
                      <div className="text-lg mt-1">{day.isRestDay ? "😴" : "🏋️"}</div>
                      <div className={`text-[10px] mt-1 ${isToday ? "text-purple-400" : "text-white/40"}`}>{day.isRestDay ? "Rest" : `${day.exercises.length} ex`}</div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
      <BottomNav />
    </div>
  );
}
