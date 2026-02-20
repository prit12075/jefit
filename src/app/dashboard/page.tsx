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
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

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
      <div className="min-h-screen bg-surface">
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

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const actualTrendData = stats.progressHistory
    .filter((entry) => typeof entry.weight === "number")
    .slice(-7)
    .map((entry) => ({ date: entry.date.slice(5), weight: entry.weight }));

  return (
    <div className="min-h-screen bg-surface">
      <div className="ambient-glow" />
      <div className="page-container relative z-10 page-enter">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Header */}
          <motion.div variants={fadeUp} className="mb-8">
            <div className="flex items-center gap-3">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-500/30"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center shadow-glow flex-shrink-0">
                  <span className="text-lg font-bold text-white">
                    {(user.displayName || profile.name || "U").charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div>
                <p className="text-white/40 text-sm font-medium">{greeting()} 👋🙂</p>
                <h1 className="text-2xl font-bold text-white">
                  {user.displayName || profile.name}
                </h1>
              </div>
            </div>
            <p className="text-white/30 text-xs mt-2">Welcome to JEFIT — your fitness companion</p>
          </motion.div>

          {/* Streak Card */}
          <motion.div variants={fadeUp} className="glass-card p-6 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-brand rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-white/40 text-sm">Current Streak</p>
                  <p className="text-4xl font-bold gradient-text">{stats.currentStreak} days</p>
                </div>
                <motion.div
                  animate={{ rotate: [0, -10, 10, -5, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-fire flex items-center justify-center text-3xl"
                  style={{ boxShadow: "0 0 24px rgba(249,115,22,0.4)" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c0 4-4 6-4 10a4 4 0 008 0c0-4-4-6-4-10z" fill="rgba(255,255,255,0.2)" /><path d="M12 22v-2" /></svg>
                </motion.div>
              </div>
              <div className="flex gap-6">
                <div>
                  <p className="text-white/40 text-xs">Workouts</p>
                  <p className="text-lg font-semibold text-white">{stats.totalWorkouts}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Calories</p>
                  <p className="text-lg font-semibold text-white">{stats.totalCaloriesBurned.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Minutes</p>
                  <p className="text-lg font-semibold text-white">{stats.totalMinutes.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Today's Workout */}
          <motion.div variants={fadeUp} className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title">Today&apos;s Workout</h2>
              <Link href="/plan" className="text-sm text-brand-400 font-medium">
                View Plan →
              </Link>
            </div>

            {todayPlan && !todayPlan.isRestDay ? (
              <Link href="/workout-session" className="block">
                <motion.div whileTap={{ scale: 0.98 }} className="glass-card-hover p-6 relative overflow-hidden">
                  <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-fire rounded-full blur-3xl opacity-10 translate-y-1/2 translate-x-1/4" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 text-xs font-semibold">
                        {todayPlan.label}
                      </span>
                      <span className="text-white/30 text-xs">
                        {todayPlan.exercises.length} exercises
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{todayPlan.day} - {todayPlan.label}</h3>
                    <p className="text-white/40 text-sm mb-4">
                      {todayPlan.exercises.slice(0, 3).map((e) => e.exercise.name).join(", ")}
                      {todayPlan.exercises.length > 3 && ` +${todayPlan.exercises.length - 3} more`}
                    </p>
                    <div className="btn-primary inline-flex items-center gap-2 !py-3 !px-6 text-sm">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                      Start Workout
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

          {/* Predicted vs Actual */}
          {profile.goalTimeline && profile.targetWeight && (
            <motion.div variants={fadeUp} className="grid grid-cols-1 gap-3 mb-6">
              <div className="glass-card p-5">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-semibold text-white">Predicted vs Actual</h2>
                  <span className="text-[10px] px-2 py-1 rounded-full bg-brand-500/15 text-brand-300">
                    {profile.weeklyFrequency} days/week
                  </span>
                </div>
                <p className="text-xs text-white/35 mb-3">Your AI projection updates as actual check-ins come in.</p>
                <ProgressProjectionChart profile={profile} progressHistory={stats.progressHistory} compact />
              </div>

              <div className="glass-card p-5">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-semibold text-white">Actual Progress</h2>
                  <span className="text-[10px] px-2 py-1 rounded-full bg-white/[0.08] text-white/60">
                    Last 7 entries
                  </span>
                </div>
                <p className="text-xs text-white/35 mb-3">Real check-ins from your recent workouts.</p>
                {actualTrendData.length > 0 ? (
                  <div className="h-36">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={actualTrendData} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
                        <defs>
                          <linearGradient id="actualDashboardGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="rgb(var(--brand-secondary-rgb))" stopOpacity={0.32} />
                            <stop offset="100%" stopColor="rgb(var(--brand-secondary-rgb))" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 9 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 9 }} axisLine={false} tickLine={false} domain={["auto", "auto"]} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: 12,
                            border: "1px solid rgba(255,255,255,0.1)",
                            background: "rgba(10,10,20,0.95)",
                          }}
                          formatter={(value: number) => [`${value} kg`, "Weight"]}
                        />
                        <Area
                          type="monotone"
                          dataKey="weight"
                          stroke="rgb(var(--brand-secondary-rgb))"
                          strokeWidth={2.2}
                          fill="url(#actualDashboardGrad)"
                          connectNulls
                          isAnimationActive
                          animationDuration={850}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-36 rounded-2xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center text-xs text-white/35">
                    Log your first workout to see actual trend.
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Quick Actions */}
          <motion.div variants={fadeUp} className="mb-6">
            <h2 className="section-title mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { href: "/workouts", icon: "📚", title: "Exercise Library", desc: "100+ exercises" },
                { href: "/progress", icon: "📊", title: "Progress", desc: "Track your gains" },
                { href: "/plan", icon: "📅", title: "Weekly Plan", desc: "Your schedule" },
                { href: "/workouts?category=yoga", icon: "🧘", title: "Yoga & Recovery", desc: "Wind down" },
              ].map((item) => (
                <Link key={item.href} href={item.href}>
                  <motion.div whileTap={{ scale: 0.96 }} className="glass-card-hover p-4 text-center">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="font-semibold text-white text-sm">{item.title}</div>
                    <div className="text-xs text-white/40 mt-1">{item.desc}</div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Weekly Overview */}
          {weeklyPlan && (
            <motion.div variants={fadeUp}>
              <h2 className="section-title mb-4">This Week</h2>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {weeklyPlan.days.map((day, i) => {
                  const isToday = i === todayPlanIndex;
                  return (
                    <motion.div
                      key={day.day}
                      whileTap={{ scale: 0.95 }}
                      className={`flex-shrink-0 w-16 py-3 rounded-2xl text-center border transition-all ${isToday
                        ? "border-brand-500/50 bg-brand-500/10"
                        : "border-white/[0.06] bg-white/[0.03]"
                        }`}
                    >
                      <div className={`text-[10px] font-medium ${isToday ? "text-brand-400" : "text-white/30"}`}>
                        {day.day.slice(0, 3)}
                      </div>
                      <div className="text-lg mt-1">
                        {day.isRestDay ? "😴" : "🏋️"}
                      </div>
                      <div className={`text-[10px] mt-1 ${isToday ? "text-brand-400" : "text-white/40"}`}>
                        {day.isRestDay ? "Rest" : `${day.exercises.length} ex`}
                      </div>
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
