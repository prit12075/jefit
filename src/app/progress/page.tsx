"use client";

import { useApp } from "@/context/AppContext";
import BottomNav from "@/components/BottomNav";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

// Placeholder data for empty state — shows the last 7 days with zero values
function getEmptyDays() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const label = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    days.push({ date: label, calories: 0, duration: 0, weight: 0 });
  }
  return days;
}

export default function ProgressPage() {
  const { profile, stats } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!profile) router.replace("/onboarding");
  }, [profile, router]);

  if (!profile) return null;

  const hasData = stats.progressHistory.length > 0;

  const weightData = hasData
    ? stats.progressHistory.filter((e) => e.weight).map((e) => ({ date: e.date.slice(5), weight: e.weight }))
    : getEmptyDays().map((d) => ({ date: d.date, weight: 0 }));

  const calorieData = hasData
    ? stats.progressHistory.map((e) => ({ date: e.date.slice(5), calories: e.caloriesBurned, duration: e.workoutDuration }))
    : getEmptyDays();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-white/[0.1] bg-surface-100/95 backdrop-blur-xl px-3 py-2 shadow-xl">
          <p className="text-xs text-white/40 mb-1">{label}</p>
          {payload.map((entry: any, i: number) => (
            <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
              {entry.name}: {entry.value}{entry.name === "weight" ? " kg" : entry.name === "calories" ? " cal" : " min"}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="ambient-glow" />
      <div className="page-container relative z-10">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="mb-6">
            <h1 className="text-3xl font-bold text-white">Progress</h1>
            <p className="text-white/40 text-sm mt-1">Track your fitness journey</p>
          </motion.div>

          {/* Stats grid */}
          <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3 mb-8">
            <div className="glass-card p-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-brand rounded-full blur-2xl opacity-20 -translate-y-1/2 translate-x-1/2" />
              <p className="text-xs text-white/40 mb-1">Current Streak</p>
              <p className="text-3xl font-bold gradient-text">{stats.currentStreak}</p>
              <p className="text-xs text-white/30">days</p>
            </div>
            <div className="glass-card p-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-fire rounded-full blur-2xl opacity-20 -translate-y-1/2 translate-x-1/2" />
              <p className="text-xs text-white/40 mb-1">Longest Streak</p>
              <p className="text-3xl font-bold gradient-text-fire">{stats.longestStreak}</p>
              <p className="text-xs text-white/30">days</p>
            </div>
            <div className="glass-card p-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-lime rounded-full blur-2xl opacity-20 -translate-y-1/2 translate-x-1/2" />
              <p className="text-xs text-white/40 mb-1">Total Workouts</p>
              <p className="text-3xl font-bold gradient-text-lime">{stats.totalWorkouts}</p>
              <p className="text-xs text-white/30">sessions</p>
            </div>
            <div className="glass-card p-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-2xl opacity-20 -translate-y-1/2 translate-x-1/2" />
              <p className="text-xs text-white/40 mb-1">Total Calories</p>
              <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">{stats.totalCaloriesBurned.toLocaleString()}</p>
              <p className="text-xs text-white/30">burned</p>
            </div>
          </motion.div>

          {/* Smart Progress Graph */}
          {profile.goalTimeline && profile.targetWeight && profile.goalType !== "maintain" && (() => {
            const startDate = new Date(profile.goalTimeline!.start);
            const endDate = new Date(profile.goalTimeline!.end);
            const totalDays = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
            const startWeight = profile.weight;
            const targetW = profile.targetWeight!;
            const freq = profile.weeklyFrequency || 5;

            // Generate curve based on frequency
            // 3 days = slower (linear-ish), 5 = moderate (slight curve), 6 = fast (aggressive curve)
            const easeFactor = freq === 3 ? 0.6 : freq === 5 ? 1.0 : 1.5;
            const numPoints = Math.min(12, Math.max(6, Math.floor(totalDays / 7)));
            const graphData = [];

            for (let i = 0; i <= numPoints; i++) {
              const t = i / numPoints; // 0..1 progress
              // Ease function: faster start for higher frequency
              const eased = 1 - Math.pow(1 - t, easeFactor);
              const expectedWeight = Math.round((startWeight + (targetW - startWeight) * eased) * 10) / 10;
              const pointDate = new Date(startDate.getTime() + (endDate.getTime() - startDate.getTime()) * t);
              const label = `${pointDate.toLocaleString("en", { month: "short" })} ${pointDate.getDate()}`;
              graphData.push({ date: label, expected: expectedWeight });
            }

            const formatDate = (d: Date) => d.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });

            return (
              <motion.div variants={fadeUp} className="glass-card p-5 mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-brand rounded-full blur-3xl opacity-10 -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="font-semibold text-white">Smart Progress</h2>
                    <span className="text-[10px] px-2 py-1 rounded-full bg-brand-500/15 text-brand-400 font-semibold">
                      {freq} days/week
                    </span>
                  </div>
                  <p className="text-xs text-white/30 mb-4">
                    Expected {profile.goalType === "lose_weight" ? "weight loss" : "muscle gain"} curve
                  </p>

                  {/* Start/End badges */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-center">
                      <p className="text-[10px] text-white/30">Start</p>
                      <p className="text-lg font-bold text-white">{startWeight} kg</p>
                      <p className="text-[10px] text-white/40">{formatDate(startDate)}</p>
                    </div>
                    <div className="flex-1 mx-4 h-px bg-gradient-to-r from-brand-500/40 to-accent-purple/40" />
                    <div className="text-center">
                      <p className="text-[10px] text-white/30">Target</p>
                      <p className="text-lg font-bold gradient-text">{targetW} kg</p>
                      <p className="text-[10px] text-white/40">{formatDate(endDate)}</p>
                    </div>
                  </div>

                  {/* Chart */}
                  <div className="h-52">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={graphData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="smartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0090ff" stopOpacity={0.35} />
                            <stop offset="50%" stopColor="#a855f7" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="smartStroke" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#0090ff" />
                            <stop offset="100%" stopColor="#a855f7" />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                        <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9 }} axisLine={false} tickLine={false} />
                        <YAxis domain={["auto", "auto"]} tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9 }} axisLine={false} tickLine={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                          type="monotone"
                          dataKey="expected"
                          stroke="url(#smartStroke)"
                          strokeWidth={3}
                          fill="url(#smartGrad)"
                          dot={{ fill: "#0090ff", strokeWidth: 0, r: 3 }}
                          activeDot={{ fill: "#a855f7", strokeWidth: 2, stroke: "#fff", r: 5 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Speed labels */}
                  <div className="flex items-center justify-center gap-6 mt-3">
                    {[{ d: 3, label: "Steady", color: "text-green-400" }, { d: 5, label: "Moderate", color: "text-brand-400" }, { d: 6, label: "Intense", color: "text-orange-400" }].map((s) => (
                      <span key={s.d} className={`text-[10px] font-medium ${freq === s.d ? s.color : "text-white/20"}`}>
                        {s.d}d = {s.label}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* Weight chart — always visible */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-6">
            <h2 className="font-semibold text-white mb-1">Weight Progress</h2>
            <p className="text-xs text-white/30 mb-4">
              {hasData ? `Last ${weightData.length} entries` : "Start logging to see your trend"}
            </p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weightData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0090ff" stopOpacity={hasData ? 0.3 : 0.05} />
                      <stop offset="95%" stopColor="#0090ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={hasData ? ["auto", "auto"] : [0, 100]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="weight" stroke={hasData ? "#0090ff" : "rgba(0,144,255,0.2)"} strokeWidth={2} fill="url(#weightGrad)" dot={hasData ? { fill: "#0090ff", strokeWidth: 0, r: 3 } : false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Calories chart — always visible */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-6">
            <h2 className="font-semibold text-white mb-1">Calories Burned</h2>
            <p className="text-xs text-white/30 mb-4">
              {hasData ? "Daily breakdown" : "Complete workouts to track calories"}
            </p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={calorieData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#ef4444" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={hasData ? ["auto", "auto"] : [0, 500]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="calories" fill="url(#calGrad)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Duration chart — always visible */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-6">
            <h2 className="font-semibold text-white mb-1">Workout Duration</h2>
            <p className="text-xs text-white/30 mb-4">
              {hasData ? "Minutes per session" : "Track your workout time"}
            </p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={calorieData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="durGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={hasData ? ["auto", "auto"] : [0, 60]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="duration" fill="url(#durGrad)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Activity History */}
          <motion.div variants={fadeUp}>
            <h2 className="section-title mb-4">Recent Activity</h2>
            {stats.progressHistory.length > 0 ? (
              <div className="space-y-3">
                {stats.progressHistory.slice().reverse().map((entry, i) => (
                  <div key={i} className="glass-card p-4 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${entry.workoutCompleted ? "bg-green-500/20" : "bg-white/[0.05]"
                      }`}>
                      {entry.workoutCompleted ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">
                        {entry.workoutCompleted ? "Workout Completed" : "Rest Day"}
                      </p>
                      <p className="text-xs text-white/30">{entry.date}</p>
                    </div>
                    {entry.workoutCompleted && (
                      <div className="text-right">
                        <p className="text-sm font-semibold text-accent-coral">{entry.caloriesBurned} cal</p>
                        <p className="text-xs text-white/30">{entry.workoutDuration} min</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-card p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-brand-500/10 flex items-center justify-center mx-auto mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0090ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No Activity Yet</h3>
                <p className="text-white/40 text-sm">Complete your first workout and your progress will show up here!</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
      <BottomNav />
    </div>
  );
}

