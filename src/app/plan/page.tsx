"use client";

import { useApp } from "@/context/AppContext";
import BottomNav from "@/components/BottomNav";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ExerciseIllustration from "@/components/ExerciseIllustration";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export default function PlanPage() {
  const { profile, weeklyPlan, generatePlan } = useApp();
  const router = useRouter();
  const [isRegenerating, setIsRegenerating] = useState(false);

  useEffect(() => {
    if (!profile) { router.replace("/onboarding"); return; }
    if (!weeklyPlan) generatePlan();
  }, [profile, weeklyPlan, generatePlan, router]);

  if (!profile || !weeklyPlan) return null;

  const todayIndex = new Date().getDay();
  const dayMap = [6, 0, 1, 2, 3, 4, 5];
  const todayPlanIndex = dayMap[todayIndex];

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    // Small delay for visual feedback
    await new Promise((r) => setTimeout(r, 800));
    generatePlan();
    setIsRegenerating(false);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="ambient-glow" />
      <div className="page-container relative z-10 page-enter">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="mb-6">
            <h1 className="text-3xl font-bold text-white">Weekly Plan</h1>
            <p className="text-white/40 text-sm mt-1">
              Week {weeklyPlan.weekNumber} &middot; Focus: {weeklyPlan.focus}
            </p>
          </motion.div>

          {/* Regenerate button with loading */}
          <motion.div variants={fadeUp} className="mb-6">
            <motion.button
              onClick={handleRegenerate}
              disabled={isRegenerating}
              whileHover={{ scale: isRegenerating ? 1 : 1.01 }}
              whileTap={{ scale: isRegenerating ? 1 : 0.98 }}
              className={`btn-secondary w-full flex items-center justify-center gap-2 !py-3 ${isRegenerating ? "opacity-60 cursor-wait" : ""}`}
            >
              {isRegenerating ? (
                <>
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                  </svg>
                  Generating...
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
                    <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
                  </svg>
                  Regenerate Plan
                </>
              )}
            </motion.button>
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
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${isToday ? "bg-brand-500/20" : "bg-white/[0.05]"}`}
                      >
                        {day.isRestDay ? (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round">
                            <path d="M18 8h1a4 4 0 010 8h-1" /><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
                            <line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" />
                          </svg>
                        ) : (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isToday ? "#0090ff" : "rgba(255,255,255,0.5)"} strokeWidth="1.5" strokeLinecap="round">
                            <path d="M17.5 4.5c1 0 2 1 2 2v11c0 1-1 2-2 2" />
                            <path d="M6.5 4.5c-1 0-2 1-2 2v11c0 1 1 2 2 2" />
                            <path d="M20.5 7.5c.5 0 1 .5 1 1v7c0 .5-.5 1-1 1" />
                            <path d="M3.5 7.5c-.5 0-1 .5-1 1v7c0 .5.5 1 1 1" />
                            <line x1="6.5" y1="12" x2="17.5" y2="12" />
                          </svg>
                        )}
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
                        <motion.div
                          key={j}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.03] border border-white/[0.04]"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <ExerciseIllustration
                              exerciseId={pe.exercise.id}
                              exerciseName={pe.exercise.name}
                              category={pe.exercise.category}
                              size={24}
                              className="!rounded-lg flex-shrink-0"
                              videoUrl={pe.exercise.videoUrl}
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-white truncate">
                                {pe.exercise.name}
                              </p>
                              <p className="text-xs text-white/30">
                                {pe.exercise.targetMuscles.slice(0, 2).join(", ")}
                              </p>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0 ml-3">
                            <p className="text-xs text-white/60 font-medium">
                              {pe.sets} x {pe.reps}
                            </p>
                            <p className="text-[10px] text-white/30">
                              {pe.restSeconds}s rest
                            </p>
                          </div>
                        </motion.div>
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
