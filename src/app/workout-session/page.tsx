"use client";

import { useApp } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import ExerciseIllustration from "@/components/ExerciseIllustration";

export default function WorkoutSessionPage() {
  const { profile, weeklyPlan, generatePlan, markExerciseComplete, addProgressEntry } = useApp();
  const router = useRouter();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTimer, setRestTimer] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [workoutStartTime] = useState(Date.now());
  const [totalCalories, setTotalCalories] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [started, setStarted] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!profile) { router.replace("/onboarding"); return; }
    if (!weeklyPlan) generatePlan();
  }, [profile, weeklyPlan, generatePlan, router]);

  // 3-2-1 countdown to start
  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(t);
    } else {
      setStarted(true);
      setCountdown(null);
    }
  }, [countdown]);

  // Rest timer
  useEffect(() => {
    if (isResting && restTimer > 0) {
      timerRef.current = setTimeout(() => setRestTimer((t) => t - 1), 1000);
    } else if (isResting && restTimer === 0) {
      setIsResting(false);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isResting, restTimer]);

  const todayIndex = new Date().getDay();
  const dayMap = [6, 0, 1, 2, 3, 4, 5];
  const todayPlanIndex = dayMap[todayIndex];
  const todayPlan = weeklyPlan?.days[todayPlanIndex];
  const todayExercises = todayPlan?.exercises || [];
  const currentExercise = todayExercises[currentIndex];

  const completeSet = useCallback(() => {
    if (!currentExercise) return;

    const cals = currentExercise.exercise.caloriesPerMinute * 2;
    setTotalCalories((c) => c + cals);

    if (currentSet < currentExercise.sets) {
      setCurrentSet((s) => s + 1);
      setRestTimer(currentExercise.restSeconds);
      setIsResting(true);
    } else {
      markExerciseComplete(currentExercise.exercise.id);
      if (currentIndex < todayExercises.length - 1) {
        setCurrentIndex((i) => i + 1);
        setCurrentSet(1);
        setRestTimer(60);
        setIsResting(true);
      } else {
        const duration = Math.round((Date.now() - workoutStartTime) / 60000);
        addProgressEntry({
          date: new Date().toISOString().split("T")[0],
          workoutCompleted: true,
          caloriesBurned: totalCalories + cals,
          workoutDuration: duration,
          exercisesCompleted: todayExercises.length,
        });
        setShowConfetti(true);
        setTimeout(() => setShowComplete(true), 400);
      }
    }
  }, [currentExercise, currentSet, currentIndex, todayExercises, markExerciseComplete, addProgressEntry, workoutStartTime, totalCalories]);

  const skipRest = () => {
    setIsResting(false);
    setRestTimer(0);
  };

  if (!profile || !weeklyPlan) return null;

  if (!todayPlan || todayPlan.isRestDay) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-6">
        <div className="ambient-glow" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center relative z-10">
          <div className="text-6xl mb-4">😴</div>
          <h1 className="text-2xl font-bold text-white mb-2">Rest Day</h1>
          <p className="text-white/40 mb-6">No workout scheduled for today. Enjoy your recovery!</p>
          <button onClick={() => router.push("/dashboard")} className="btn-primary">Back to Dashboard</button>
        </motion.div>
      </div>
    );
  }

  // Countdown screen
  if (countdown !== null) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="ambient-glow" />
        <AnimatePresence mode="wait">
          <motion.div
            key={countdown}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 text-center"
          >
            {countdown > 0 ? (
              <span className="text-9xl font-bold gradient-text">{countdown}</span>
            ) : (
              <span className="text-5xl font-bold text-white">GO!</span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // Pre-start screen
  if (!started) {
    return (
      <div className="min-h-screen bg-surface flex flex-col">
        <div className="ambient-glow" />
        <div className="flex-1 relative z-10 px-6 flex flex-col items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="w-20 h-20 rounded-3xl bg-gradient-brand flex items-center justify-center text-4xl mx-auto mb-6 shadow-glow">
              ⚡
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">{todayPlan.label}</h1>
            <p className="text-white/40 mb-2">{todayPlan.day}</p>
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="text-sm text-white/30">{todayExercises.length} exercises</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="text-sm text-white/30">~{profile.timeAvailability} min</span>
            </div>

            {/* Exercise preview list */}
            <div className="glass-card p-4 mb-8 max-w-sm mx-auto text-left max-h-60 overflow-y-auto">
              {todayExercises.map((pe, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/[0.04] last:border-0">
                  <ExerciseIllustration
                    exerciseId={pe.exercise.id}
                    exerciseName={pe.exercise.name}
                    category={pe.exercise.category}
                    size={28}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{pe.exercise.name}</p>
                    <p className="text-[10px] text-white/30">{pe.sets} x {pe.reps}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        <div className="relative z-10 px-6 pb-8">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => setCountdown(3)}
            className="btn-primary w-full text-lg !py-5 flex items-center justify-center gap-3"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
            Start Workout
          </motion.button>
          <button onClick={() => router.push("/dashboard")} className="w-full mt-3 py-3 text-sm text-white/30 hover:text-white/50 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // Completion screen with confetti
  if (showComplete) {
    const duration = Math.round((Date.now() - workoutStartTime) / 60000);
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-6 relative overflow-hidden">
        <div className="ambient-glow" />

        {/* Confetti particles */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none z-20">
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: "50%",
                  y: "40%",
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  x: `${Math.random() * 100}%`,
                  y: `${Math.random() * 100}%`,
                  scale: [0, 1, 0.5],
                  opacity: [1, 1, 0],
                  rotate: Math.random() * 720,
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  delay: Math.random() * 0.3,
                  ease: "easeOut",
                }}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  background: ["#0090ff", "#a855f7", "#f97316", "#c8ff00", "#06b6d4", "#ef4444"][i % 6],
                }}
              />
            ))}
          </div>
        )}

        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="text-center relative z-10 w-full max-w-sm"
        >
          <motion.div
            animate={{ rotate: [0, -15, 15, -10, 10, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-28 h-28 rounded-full bg-gradient-brand flex items-center justify-center text-6xl mx-auto mb-6 shadow-glow-lg"
          >
            🎉
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-3xl font-bold text-white mb-2"
          >
            Workout Complete!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-white/40 mb-8"
          >
            Amazing work, {profile.name}!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="glass-card p-6 mb-6"
          >
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold gradient-text">{duration || 1}</p>
                <p className="text-xs text-white/40">minutes</p>
              </div>
              <div>
                <p className="text-2xl font-bold gradient-text-fire">{totalCalories}</p>
                <p className="text-xs text-white/40">calories</p>
              </div>
              <div>
                <p className="text-2xl font-bold gradient-text-lime">{todayExercises.length}</p>
                <p className="text-xs text-white/40">exercises</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <button onClick={() => router.push("/dashboard")} className="btn-primary w-full">
              Back to Dashboard
            </button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  const progress = ((currentIndex + (currentSet - 1) / currentExercise.sets) / todayExercises.length) * 100;

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <div className="ambient-glow" />

      {/* Header */}
      <div className="relative z-10 px-6 pt-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => router.push("/dashboard")} className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.1] transition-all">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
          <div className="text-center">
            <p className="text-xs text-white/40">{todayPlan.label}</p>
            <p className="text-sm font-semibold text-white">
              {currentIndex + 1} / {todayExercises.length}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/40">Calories</p>
            <p className="text-sm font-semibold text-accent-coral">{totalCalories}</p>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-brand rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        {/* Exercise dots */}
        <div className="flex gap-1 mt-2 justify-center">
          {todayExercises.map((_, i) => (
            <motion.div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all ${i < currentIndex ? "bg-brand-500" : i === currentIndex ? "bg-brand-400 w-4" : "bg-white/10"
                }`}
              layout
            />
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 relative z-10 px-6 py-6 flex flex-col">
        <AnimatePresence mode="wait">
          {isResting ? (
            <motion.div
              key="rest"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex-1 flex flex-col items-center justify-center"
            >
              <p className="text-white/40 text-sm font-medium mb-4 tracking-widest uppercase">Rest Time</p>
              <div className="relative w-44 h-44 mb-8">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                  <circle
                    cx="60" cy="60" r="54"
                    fill="none"
                    stroke="url(#restGradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    strokeDashoffset={`${2 * Math.PI * 54 * (1 - restTimer / (currentExercise?.restSeconds || 60))}`}
                    style={{ transition: "stroke-dashoffset 1s linear" }}
                  />
                  <defs>
                    <linearGradient id="restGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#0090ff" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    key={restTimer}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-5xl font-bold text-white"
                  >
                    {restTimer}
                  </motion.span>
                </div>
              </div>
              <p className="text-white/30 text-sm mb-2">Up next</p>
              <p className="text-white/60 text-base font-medium mb-6">
                {currentSet <= currentExercise.sets ? `Set ${currentSet} of ${currentExercise.exercise.name}` : todayExercises[currentIndex + 1]?.exercise.name || "Done!"}
              </p>
              <motion.button whileTap={{ scale: 0.95 }} onClick={skipRest} className="btn-secondary !py-3 !px-8">
                Skip Rest
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key={`exercise-${currentIndex}-${currentSet}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="flex-1 flex flex-col"
            >
              {/* Exercise illustration */}
              <div className="flex justify-center mb-6">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-24 h-24 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/[0.08] flex items-center justify-center"
                >
                  <ExerciseIllustration
                    exerciseId={currentExercise.exercise.id}
                    exerciseName={currentExercise.exercise.name}
                    category={currentExercise.exercise.category}
                    size={64}
                  />
                </motion.div>
              </div>

              {/* Exercise info */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">{currentExercise.exercise.name}</h2>
                <div className="flex items-center justify-center gap-3 text-sm text-white/40">
                  <span>{currentExercise.exercise.targetMuscles.slice(0, 2).join(", ")}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span>{currentExercise.exercise.equipment[0] === "no_equipment" ? "Bodyweight" : currentExercise.exercise.equipment[0]?.replace("_", " ")}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="px-2 py-0.5 rounded-full bg-brand-500/15 text-brand-300 text-[11px]">
                    {currentExercise.exercise.difficulty}
                  </span>
                </div>
              </div>

              {/* Sets display */}
              <div className="glass-card p-5 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-white/50">Set</span>
                  <span className="text-2xl font-bold text-white">
                    {currentSet} <span className="text-white/30 text-lg">/ {currentExercise.sets}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-white/50">Reps</span>
                  <span className="text-xl font-bold gradient-text">{currentExercise.reps}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/50">Rest</span>
                  <span className="text-sm text-white/40">{currentExercise.restSeconds}s</span>
                </div>

                {/* Set indicators */}
                <div className="flex gap-2 mt-4">
                  {Array.from({ length: currentExercise.sets }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={false}
                      animate={{
                        backgroundColor: i < currentSet - 1 ? "#0090ff" : i === currentSet - 1 ? "rgba(0,144,255,0.4)" : "rgba(255,255,255,0.06)",
                      }}
                      className="flex-1 h-2.5 rounded-full"
                    />
                  ))}
                </div>
              </div>

              {/* Form tip */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-4 mb-6 border-l-2 border-brand-500/50"
              >
                <p className="text-xs text-brand-400 font-medium mb-1">Form Tip</p>
                <p className="text-sm text-white/50">
                  {currentExercise.exercise.formTips[Math.min(currentSet - 1, currentExercise.exercise.formTips.length - 1)]}
                </p>
              </motion.div>

              <div className="mt-auto" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom action */}
      {!isResting && (
        <div className="relative z-10 px-6 pb-8">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={completeSet}
            className="btn-primary w-full text-lg !py-5"
          >
            {currentSet === currentExercise?.sets && currentIndex === todayExercises.length - 1
              ? "Finish Workout 🎉"
              : currentSet === currentExercise?.sets
                ? "Complete Exercise ✓"
                : "Complete Set"}
          </motion.button>
        </div>
      )}
    </div>
  );
}
