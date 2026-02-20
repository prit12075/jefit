"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { Zap } from "lucide-react";
import {
  UserProfile,
  FitnessGoal,
  ExperienceLevel,
  WorkoutPreference,
  Equipment,
  TargetArea,
  DietaryPreference,
} from "@/types";
import { calculateEstimatedEndDate } from "@/lib/progressPrediction";

const steps = [
  "Welcome",
  "Basic Info",
  "Fitness Goal",
  "Experience",
  "Workout Preference",
  "Equipment",
  "Target Areas",
  "Schedule",
  "Diet",
  "Target Weight",
  "Estimated Timeline",
];

const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 320 : -320, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -320 : 320, opacity: 0 }),
};

const getDefaultDaysForFrequency = (freq: number) => {
  if (freq === 3) return ["Monday", "Wednesday", "Friday"];
  if (freq === 5) return ["Monday", "Tuesday", "Thursday", "Friday", "Saturday"];
  return ["Monday", "Tuesday", "Wednesday", "Friday", "Saturday", "Sunday"];
};

export default function OnboardingPage() {
  const router = useRouter();
  const { setProfile, generatePlan, isOnboarded } = useApp();
  const { user, isLoading } = useAuth();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [validationError, setValidationError] = useState("");
  const [startingFlow, setStartingFlow] = useState(false);

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/auth");
      return;
    }
    if (isOnboarded) router.replace("/dashboard");
  }, [isLoading, user, isOnboarded, router]);

  const [name, setName] = useState(user?.displayName || "");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "other">("male");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>("build_muscle");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>("beginner");
  const [workoutPref, setWorkoutPref] = useState<WorkoutPreference>("both");
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [targetAreas, setTargetAreas] = useState<TargetArea[]>([]);
  const [timeAvailability, setTimeAvailability] = useState(30);
  const [weeklyFrequency, setWeeklyFrequency] = useState<3 | 5 | 6>(5);
  const [selectedWorkoutDays, setSelectedWorkoutDays] = useState<string[]>(getDefaultDaysForFrequency(5));
  const [dietaryPref, setDietaryPref] = useState<DietaryPreference>("none");
  const [targetWeight, setTargetWeight] = useState("");
  const timelineStart = new Date().toISOString().split("T")[0];

  const timelineGoalType = useMemo<"lose_weight" | "gain_muscle" | "maintain">(() => {
    if (fitnessGoal === "lose_weight") return "lose_weight";
    if (fitnessGoal === "build_muscle") return "gain_muscle";
    return "maintain";
  }, [fitnessGoal]);

  const estimatedEndDate = useMemo(() => {
    const currentWeight = parseInt(weight) || 70;
    const goalWeight = parseInt(targetWeight) || currentWeight;
    return calculateEstimatedEndDate(currentWeight, goalWeight, timelineGoalType, weeklyFrequency, new Date(timelineStart));
  }, [weight, targetWeight, timelineGoalType, weeklyFrequency, timelineStart]);

  const estimatedWeeks = useMemo(() => {
    const days = Math.max(1, Math.ceil((new Date(estimatedEndDate).getTime() - new Date(timelineStart).getTime()) / (1000 * 60 * 60 * 24)));
    return Math.ceil(days / 7);
  }, [estimatedEndDate, timelineStart]);

  const validateStep = (): boolean => {
    setValidationError("");
    switch (step) {
      case 1:
        if (!name.trim()) { setValidationError("Please enter your name."); return false; }
        if (!age || parseInt(age) < 10 || parseInt(age) > 120) { setValidationError("Please enter a valid age."); return false; }
        if (!height || parseInt(height) < 50 || parseInt(height) > 300) { setValidationError("Please enter a valid height."); return false; }
        if (!weight || parseInt(weight) < 20 || parseInt(weight) > 500) { setValidationError("Please enter a valid weight."); return false; }
        return true;
      case 5:
        if (equipment.length === 0) { setValidationError("Please select at least one equipment option."); return false; }
        return true;
      case 6:
        if (targetAreas.length === 0) { setValidationError("Please select at least one target area."); return false; }
        return true;
      case 7:
        if (selectedWorkoutDays.length !== weeklyFrequency) {
          setValidationError(`Please select exactly ${weeklyFrequency} workout days.`);
          return false;
        }
        return true;
      case 9:
        if (!targetWeight || parseInt(targetWeight) < 20 || parseInt(targetWeight) > 500) {
          setValidationError("Please enter a valid target weight.");
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const syncDaysToFrequency = (freq: 3 | 5 | 6) => {
    setWeeklyFrequency(freq);
    setValidationError("");
    setSelectedWorkoutDays((prev) => {
      const defaults = getDefaultDaysForFrequency(freq);
      const unique = prev.filter((day) => weekDays.includes(day));
      const merged = [...unique, ...defaults.filter((day) => !unique.includes(day))];
      return merged.slice(0, freq);
    });
  };

  const toggleWorkoutDay = (day: string) => {
    setValidationError("");
    setSelectedWorkoutDays((prev) => {
      if (prev.includes(day)) return prev.filter((d) => d !== day);
      if (prev.length >= weeklyFrequency) return prev;
      return [...prev, day];
    });
  };

  const next = () => {
    if (!validateStep()) return;

    if (step === 0) {
      setStartingFlow(true);
      setTimeout(() => {
        setStartingFlow(false);
        setDir(1);
        setStep(1);
      }, 1150);
      return;
    }

    setDir(1);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const prev = () => {
    setValidationError("");
    setDir(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const toggleEquipment = (value: Equipment) => {
    setValidationError("");
    setEquipment((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]));
  };

  const toggleTarget = (value: TargetArea) => {
    setValidationError("");
    setTargetAreas((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]));
  };

  const handleComplete = () => {
    if (!validateStep()) return;

    const profile: UserProfile = {
      name: name.trim(),
      age: parseInt(age),
      gender,
      height: parseInt(height),
      weight: parseInt(weight),
      fitnessGoal,
      experienceLevel,
      workoutPreference: workoutPref,
      equipment,
      targetAreas,
      timeAvailability,
      weeklyFrequency,
      selectedWorkoutDays,
      dietaryPreference: dietaryPref,
      targetWeight: parseInt(targetWeight) || parseInt(weight),
      goalTimeline: { start: timelineStart, end: estimatedEndDate },
      goalType: timelineGoalType,
    };

    setProfile(profile);
    setTimeout(() => {
      generatePlan();
      router.push("/dashboard");
    }, 120);
  };

  const isLastStep = step === steps.length - 1;

  if (isLoading || !user) return null;

  return (
    <div className="min-h-screen bg-surface flex flex-col relative overflow-hidden">
      <div className="ambient-glow" />

      <AnimatePresence>
        {startingFlow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 bg-surface/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.55, 0] }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-brand"
              style={{ mixBlendMode: "screen" }}
            />
            <motion.div
              initial={{ x: "-18vw", y: "44vh", rotate: 0, scale: 0.85 }}
              animate={{ x: "108vw", y: ["44vh", "42vh", "44vh"], rotate: [0, -5, 0], scale: [0.85, 1, 0.95] }}
              transition={{ duration: 1.05, ease: [0.2, 0.9, 0.2, 1] }}
              className="absolute w-20 h-20 rounded-2xl bg-gradient-brand p-1 shadow-glow-lg"
            >
              <Image src="/jefit-logo.png" alt="Runner" width={80} height={80} className="object-cover rounded-xl" />
            </motion.div>
            <motion.div
              initial={{ x: "-15vw", y: "45vh", opacity: 0 }}
              animate={{ x: "106vw", y: "45vh", opacity: [0, 1, 0.2, 0] }}
              transition={{ duration: 1.05, ease: "easeInOut" }}
              className="absolute text-4xl"
            >
              🏃‍♂️
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 px-6 pt-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-brand shadow-glow flex items-center justify-center text-white">
              <Zap size={20} strokeWidth={2.2} />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.45em] text-white/50">Elite Fit</p>
              <p className="text-base font-semibold text-white">Intelligent Coaching Suite</p>
            </div>
          </div>
          {step === 0 && (
            <button
              className="text-sm font-semibold text-white/50 hover:text-white transition-colors"
              onClick={() => { setDir(1); setStep(1); }}
            >
              Skip
            </button>
          )}
        </div>
        <div className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-4 shadow-inner-glow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] uppercase tracking-[0.4em] text-white/45">Step {step + 1} of {steps.length}</span>
            <span className="text-xs font-semibold text-white/70">{steps[step]}</span>
          </div>
          <div className="h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #b54bff, #ff69da)" }}
              animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 relative z-10 px-6 py-8 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full"
          >
            {step === 0 && (
              <div className="space-y-8 pt-6">
                <div className="relative rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-white/[0.06] via-white/[0.015] to-transparent p-6 shadow-card overflow-hidden">
                  <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 15% 10%, rgba(181,75,255,0.25), transparent 50%)" }} />
                  <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 90% 0%, rgba(255,105,218,0.2), transparent 50%)" }} />
                  <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] shadow-inner-glow">
                    <Image src="/exercises/running.png" alt="Athlete sprinting" width={600} height={360} className="w-full object-cover" priority />
                  </div>
                  <div className="relative mt-6 text-left space-y-3">
                    <p className="text-xs uppercase tracking-[0.45em] text-white/50">Variant 1 of 4</p>
                    <h1 className="text-4xl font-bold text-white leading-tight">
                      Welcome to <span className="text-brand-300">Elite Fit</span>
                    </h1>
                    <p className="text-white/60 text-base leading-relaxed">
                      Smart tracking. Elite progress. Your journey starts here.
                    </p>
                  </div>
                  <div className="relative flex items-center gap-2 mt-6">
                    {[0, 1, 2, 3].map((dot) => (
                      <span
                        key={dot}
                        className={`h-1.5 rounded-full transition-all ${dot === 0 ? "w-12 bg-gradient-brand" : "w-4 bg-white/15"}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={next}
                    className="mt-6 w-full rounded-3xl border border-brand-500/40 bg-gradient-brand text-white font-semibold text-lg py-4 shadow-glow hover:shadow-glow-lg transition-all flex items-center justify-center gap-2"
                  >
                    Get Started
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
                <p className="text-xs text-center text-white/35 tracking-[0.3em] uppercase">Swipe to explore · AI-tailored setup</p>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">About You</h2>
                <p className="text-white/40 mb-8">Tell us a bit about yourself</p>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-white/60 mb-2 block">Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">Age</label>
                      <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="25" className="input-field" />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">Gender</label>
                      <div className="flex gap-2">
                        {(["male", "female", "other"] as const).map((g) => (
                          <button key={g} onClick={() => setGender(g)} className={gender === g ? "chip-active flex-1" : "chip flex-1"}>
                            {g === "male" ? "♂" : g === "female" ? "♀" : "⚧"} {g.charAt(0).toUpperCase() + g.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">Height (cm)</label>
                      <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="170" className="input-field" />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">Weight (kg)</label>
                      <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" className="input-field" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Goal</h2>
                <p className="text-white/40 mb-8">What do you want to achieve?</p>
                <div className="space-y-3">
                  {([
                    { value: "lose_weight", label: "Lose Weight", icon: "🔥", desc: "Burn fat and get lean" },
                    { value: "build_muscle", label: "Build Muscle", icon: "💪", desc: "Gain strength and size" },
                    { value: "maintain_fitness", label: "Maintain Fitness", icon: "⚖️", desc: "Stay in shape" },
                    { value: "increase_stamina", label: "Increase Stamina", icon: "🫁", desc: "Boost endurance" },
                    { value: "improve_flexibility", label: "Improve Flexibility", icon: "🧘", desc: "Get more flexible" },
                  ] as const).map((g) => (
                    <button
                      key={g.value}
                      onClick={() => setFitnessGoal(g.value)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${fitnessGoal === g.value
                        ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                        : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{g.icon}</span>
                        <div>
                          <div className="font-semibold text-white">{g.label}</div>
                          <div className="text-sm text-white/40">{g.desc}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Experience Level</h2>
                <p className="text-white/40 mb-8">How would you describe your fitness level?</p>
                <div className="space-y-4">
                  {([
                    { value: "beginner", label: "Beginner", icon: "🌱", desc: "New to working out or returning after a long break" },
                    { value: "intermediate", label: "Intermediate", icon: "🌿", desc: "Been training consistently for 6+ months" },
                    { value: "advanced", label: "Advanced", icon: "🌳", desc: "Training for 2+ years with solid technique" },
                  ] as const).map((l) => (
                    <button
                      key={l.value}
                      onClick={() => setExperienceLevel(l.value)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${experienceLevel === l.value
                        ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                        : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{l.icon}</span>
                        <div>
                          <div className="font-semibold text-white text-lg">{l.label}</div>
                          <div className="text-sm text-white/40">{l.desc}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Where do you train?</h2>
                <p className="text-white/40 mb-8">We&apos;ll customize exercises for your setup</p>
                <div className="space-y-4">
                  {([
                    { value: "gym", label: "Gym", icon: "🏢", desc: "Full gym access with machines and free weights" },
                    { value: "home", label: "Home", icon: "🏠", desc: "Working out at home with minimal or no equipment" },
                    { value: "both", label: "Both", icon: "🔄", desc: "Mix of gym and home workouts" },
                  ] as const).map((w) => (
                    <button
                      key={w.value}
                      onClick={() => setWorkoutPref(w.value)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${workoutPref === w.value
                        ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                        : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{w.icon}</span>
                        <div>
                          <div className="font-semibold text-white text-lg">{w.label}</div>
                          <div className="text-sm text-white/40">{w.desc}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Equipment</h2>
                <p className="text-white/40 mb-8">Select all equipment you have access to</p>
                <div className="grid grid-cols-2 gap-3">
                  {([
                    { value: "dumbbells", label: "Dumbbells", icon: "🏋️" },
                    { value: "barbell", label: "Barbell", icon: "🏋️‍♂️" },
                    { value: "machines", label: "Machines", icon: "⚙️" },
                    { value: "resistance_bands", label: "Bands", icon: "🪢" },
                    { value: "no_equipment", label: "No Equipment", icon: "🤲" },
                  ] as const).map((e) => (
                    <button
                      key={e.value}
                      onClick={() => toggleEquipment(e.value)}
                      className={`p-4 rounded-2xl border text-center transition-all duration-300 ${equipment.includes(e.value)
                        ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                        : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      <div className="text-3xl mb-2">{e.icon}</div>
                      <div className="font-medium text-white text-sm">{e.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 6 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Target Areas</h2>
                <p className="text-white/40 mb-8">Which body parts do you want to focus on?</p>
                <div className="grid grid-cols-2 gap-3">
                  {([
                    { value: "full_body", label: "Full Body", icon: "🧍" },
                    { value: "chest", label: "Chest", icon: "🫁" },
                    { value: "back", label: "Back", icon: "🔙" },
                    { value: "legs", label: "Legs", icon: "🦵" },
                    { value: "arms", label: "Arms", icon: "🦾" },
                    { value: "core", label: "Core", icon: "🎯" },
                  ] as const).map((target) => (
                    <button
                      key={target.value}
                      onClick={() => toggleTarget(target.value)}
                      className={`p-4 rounded-2xl border text-center transition-all duration-300 ${targetAreas.includes(target.value)
                        ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                        : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      <div className="text-3xl mb-2">{target.icon}</div>
                      <div className="font-medium text-white text-sm">{target.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 7 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Weekly Schedule</h2>
                <p className="text-white/40 mb-8">Choose your training intensity and exact workout days</p>

                <div className="mb-7">
                  <label className="text-sm text-white/60 mb-3 block">Time per workout</label>
                  <div className="grid grid-cols-4 gap-3">
                    {[15, 30, 45, 60].map((minutes) => (
                      <button
                        key={minutes}
                        onClick={() => setTimeAvailability(minutes)}
                        className={`py-4 rounded-2xl border text-center transition-all duration-300 ${timeAvailability === minutes
                          ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                          : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                          }`}
                      >
                        <div className="text-xl font-bold text-white">{minutes}</div>
                        <div className="text-xs text-white/40">min</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-7">
                  <label className="text-sm text-white/60 mb-3 block">Workout frequency</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[3, 5, 6].map((days) => (
                      <button
                        key={days}
                        onClick={() => syncDaysToFrequency(days as 3 | 5 | 6)}
                        className={`py-4 rounded-2xl border text-center transition-all duration-300 ${weeklyFrequency === days
                          ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                          : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                          }`}
                      >
                        <div className="text-xl font-bold text-white">{days}</div>
                        <div className="text-xs text-white/40">days/week</div>
                        <div className="text-[10px] text-white/30 mt-1">
                          {days === 3 ? "Steady" : days === 5 ? "Moderate" : "Intense"}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm text-white/60">Choose workout days</label>
                    <span className="text-xs text-white/40">{selectedWorkoutDays.length}/{weeklyFrequency}</span>
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {weekDays.map((day) => {
                      const active = selectedWorkoutDays.includes(day);
                      return (
                        <button
                          key={day}
                          onClick={() => toggleWorkoutDay(day)}
                          className={`py-3 rounded-xl border text-center transition-all duration-300 ${active
                            ? "border-brand-500/60 bg-brand-500/15 text-brand-300"
                            : "border-white/[0.08] bg-white/[0.03] text-white/50"
                            }`}
                        >
                          <div className="text-[10px] font-semibold">{day.slice(0, 3)}</div>
                          <div className="text-[9px] mt-1">{active ? "Train" : "Rest"}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 8 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Dietary Preference</h2>
                <p className="text-white/40 mb-8">Optional — helps us personalize guidance</p>
                <div className="space-y-3">
                  {([
                    { value: "non_veg", label: "Non-Vegetarian", icon: "🍖", desc: "Includes all food types" },
                    { value: "veg", label: "Vegetarian", icon: "🥗", desc: "No meat or fish" },
                    { value: "vegan", label: "Vegan", icon: "🌱", desc: "No animal products" },
                    { value: "none", label: "Skip", icon: "⏭️", desc: "I&apos;ll decide later" },
                  ] as const).map((diet) => (
                    <button
                      key={diet.value}
                      onClick={() => setDietaryPref(diet.value)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${dietaryPref === diet.value
                        ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                        : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{diet.icon}</span>
                        <div>
                          <div className="font-semibold text-white">{diet.label}</div>
                          <div className="text-sm text-white/40">{diet.desc}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 9 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Target Weight</h2>
                <p className="text-white/40 mb-8">Set the weight you want to reach</p>
                <div className="glass-card p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-white/40">Current Weight</p>
                      <p className="text-2xl font-bold text-white">{weight || "—"} kg</p>
                    </div>
                    <div className="text-3xl">→</div>
                    <div className="text-right">
                      <p className="text-sm text-white/40">Target Weight</p>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={targetWeight}
                          onChange={(e) => setTargetWeight(e.target.value)}
                          placeholder="—"
                          className="w-24 text-right text-2xl font-bold bg-transparent border-b-2 border-brand-500/50 text-white outline-none py-1"
                        />
                        <span className="text-white/40">kg</span>
                      </div>
                    </div>
                  </div>
                  {targetWeight && weight && (
                    <div className="text-center pt-4 border-t border-white/[0.06]">
                      <p className="text-sm text-white/40">
                        {parseInt(targetWeight) < parseInt(weight)
                          ? `You need to lose ${parseInt(weight) - parseInt(targetWeight)} kg`
                          : parseInt(targetWeight) > parseInt(weight)
                            ? `You need to gain ${parseInt(targetWeight) - parseInt(weight)} kg`
                            : "You&apos;re already at your target 🎉"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 10 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Estimated completion date</h2>
                <p className="text-white/40 mb-8">Your timeline is auto-calculated from goal + target + frequency</p>

                <div className="glass-card p-5 mb-4">
                  <p className="text-xs text-white/40 mb-2">Goal Window</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-white/40">Start</p>
                      <p className="font-semibold text-white">{new Date(timelineStart).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}</p>
                    </div>
                    <div className="text-white/30">→</div>
                    <div className="text-right">
                      <p className="text-[11px] text-white/40">Estimated end</p>
                      <p className="font-semibold gradient-text">{new Date(estimatedEndDate).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="glass-card p-4">
                    <p className="text-[11px] text-white/40">Intensity</p>
                    <p className="text-lg font-bold text-white">{weeklyFrequency} days/week</p>
                  </div>
                  <div className="glass-card p-4">
                    <p className="text-[11px] text-white/40">Estimated timeline</p>
                    <p className="text-lg font-bold text-white">{estimatedWeeks} weeks</p>
                  </div>
                </div>

                <div className="glass-card p-5">
                  <p className="text-xs text-white/40 mb-2">Selected training days</p>
                  <div className="flex flex-wrap gap-2">
                    {weekDays.map((day) => {
                      const active = selectedWorkoutDays.includes(day);
                      return (
                        <span
                          key={day}
                          className={`px-3 py-1.5 rounded-full text-xs border ${active
                            ? "bg-brand-500/15 border-brand-500/30 text-brand-300"
                            : "bg-white/[0.03] border-white/[0.08] text-white/35"
                            }`}
                        >
                          {day.slice(0, 3)}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {validationError && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 px-6 pb-3">
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
            {validationError}
          </div>
        </motion.div>
      )}

      {step > 0 && (
        <div className="relative z-10 px-6 pb-8 flex gap-3">
          <button onClick={prev} className="btn-secondary flex-shrink-0 !px-6">
            Back
          </button>
          <button onClick={isLastStep ? handleComplete : next} className="btn-primary flex-1" disabled={startingFlow}>
            {isLastStep ? "Create My Plan" : "Next Step"}
          </button>
        </div>
      )}
    </div>
  );
}
