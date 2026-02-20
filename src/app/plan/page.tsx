"use client";

import { useApp } from "@/context/AppContext";
import BottomNav from "@/components/BottomNav";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export default function PlanPage() {
  const { profile, weeklyPlan, generatePlan } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!profile) { router.replace("/onboarding"); return; }
    if (!weeklyPlan) generatePlan();
  }, [profile, weeklyPlan, generatePlan, router]);

  if (!profile || !weeklyPlan) return null;

  const todayIndex = new Date().getDay();
  const dayMap = [6, 0, 1, 2, 3, 4, 5];
  const todayPlanIndex = dayMap[todayIndex];

  return (
    <div className="min-h-screen bg-surface">
      <div className="ambient-glow" />
      <div className="page-container relative z-10">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="mb-6">
            <h1 className="text-3xl font-bold text-white">Weekly Plan</h1>
            <p className="text-white/40 text-sm mt-1">
              Week {weeklyPlan.weekNumber} &middot; Focus: {weeklyPlan.focus}
            </p>
          </motion.div>

          {/* Regenerate button */}
          <motion.div variants={fadeUp} className="mb-6">
            <button
              onClick={generatePlan}
              className="btn-secondary w-full flex items-center justify-center gap-2 !py-3"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
                <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
              </svg>
              Regenerate Plan
            </button>
          </motion.div>

          <div className="space-y-4">
            {weeklyPlan.days.map((day, i) => {
              const isToday = i === todayPlanIndex;
              return (
                <motion.div
                  key={day.day}
                  variants={fadeUp}
                  className={`glass-card p-5 ${isToday ? "ring-1 ring-brand-500/30" : ""}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                          isToday ? "bg-brand-500/20" : "bg-white/[0.05]"
                        }`}
                      >
                        {day.isRestDay ? "😴" : "💪"}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white">{day.day}</span>
                          {isToday && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-400">
                              TODAY
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-white/40">{day.label}</span>
                      </div>
                    </div>
                    {!day.isRestDay && (
                      <span className="text-xs text-white/30">{day.exercises.length} exercises</span>
                    )}
                  </div>

                  {!day.isRestDay && (
                    <div className="space-y-2">
                      {day.exercises.map((pe, j) => (
                        <div
                          key={j}
                          className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.03] border border-white/[0.04]"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {pe.exercise.name}
                            </p>
                            <p className="text-xs text-white/30">
                              {pe.exercise.targetMuscles.slice(0, 2).join(", ")}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0 ml-3">
                            <p className="text-xs text-white/60 font-medium">
                              {pe.sets} x {pe.reps}
                            </p>
                            <p className="text-[10px] text-white/30">
                              {pe.restSeconds}s rest
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {day.isRestDay && (
                    <p className="text-sm text-white/30">
                      Rest and recover. Consider light stretching or a walk.
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
      <BottomNav />
    </div>
  );
}
