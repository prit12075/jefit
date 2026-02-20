"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import {
  UserProfile,
  FitnessGoal,
  ExperienceLevel,
  WorkoutPreference,
  Equipment,
  TargetArea,
  DietaryPreference,
} from "@/types";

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
  "Goal Type",
  "Target Weight",
  "Timeline",
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

export default function OnboardingPage() {
  const router = useRouter();
  const { setProfile, generatePlan, isOnboarded } = useApp();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [validationError, setValidationError] = useState("");

  // Redirect to dashboard if already onboarded
  useEffect(() => {
    if (isOnboarded) {
      router.replace("/dashboard");
    }
  }, [isOnboarded, router]);

  // Form state — pre-fill name from Google/Apple login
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
  const [weeklyFrequency, setWeeklyFrequency] = useState(4);
  const [dietaryPref, setDietaryPref] = useState<DietaryPreference>("none");
  const [goalType, setGoalType] = useState<"lose_weight" | "gain_muscle" | "maintain">("lose_weight");
  const [targetWeight, setTargetWeight] = useState("");
  const [timelineStart, setTimelineStart] = useState(new Date().toISOString().split("T")[0]);
  const [timelineEnd, setTimelineEnd] = useState("");
  const [planFrequency, setPlanFrequency] = useState(5);

  // Validate current step before proceeding
  const validateStep = (): boolean => {
    setValidationError("");
    switch (step) {
      case 0: // Welcome — no validation
        return true;
      case 1: // Basic Info
        if (!name.trim()) { setValidationError("Please enter your name."); return false; }
        if (!age || parseInt(age) < 10 || parseInt(age) > 120) { setValidationError("Please enter a valid age."); return false; }
        if (!height || parseInt(height) < 50 || parseInt(height) > 300) { setValidationError("Please enter a valid height."); return false; }
        if (!weight || parseInt(weight) < 20 || parseInt(weight) > 500) { setValidationError("Please enter a valid weight."); return false; }
        return true;
      case 2: // Fitness Goal — always has a default
        return true;
      case 3: // Experience — always has a default
        return true;
      case 4: // Workout Pref — always has a default
        return true;
      case 5: // Equipment — must select at least 1
        if (equipment.length === 0) { setValidationError("Please select at least one equipment option to continue."); return false; }
        return true;
      case 6: // Target Areas — must select at least 1
        if (targetAreas.length === 0) { setValidationError("Please select at least one target area to continue."); return false; }
        return true;
      case 7: // Schedule — always has defaults
        return true;
      case 8: // Diet — always has a default
        return true;
      case 9: // Goal Type — always has a default
        return true;
      case 10: // Target Weight
        if (!targetWeight || parseInt(targetWeight) < 20 || parseInt(targetWeight) > 500) { setValidationError("Please enter a valid target weight."); return false; }
        return true;
      case 11: // Timeline
        if (!timelineEnd) { setValidationError("Please select an end date for your goal."); return false; }
        if (new Date(timelineEnd) <= new Date(timelineStart)) { setValidationError("End date must be after start date."); return false; }
        return true;
      default:
        return true;
    }
  };

  const next = () => {
    if (!validateStep()) return;
    setDir(1);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const prev = () => { setValidationError(""); setDir(-1); setStep((s) => Math.max(s - 1, 0)); };

  const toggleEquipment = (e: Equipment) => {
    setValidationError("");
    setEquipment((prev) =>
      prev.includes(e) ? prev.filter((x) => x !== e) : [...prev, e]
    );
  };

  const toggleTarget = (t: TargetArea) => {
    setValidationError("");
    setTargetAreas((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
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
      weeklyFrequency: planFrequency,
      dietaryPreference: dietaryPref,
      targetWeight: parseInt(targetWeight) || parseInt(weight),
      goalTimeline: { start: timelineStart, end: timelineEnd },
      goalType,
    };
    setProfile(profile);
    setTimeout(() => {
      generatePlan();
      router.push("/dashboard");
    }, 100);
  };

  const isLastStep = step === steps.length - 1;

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <div className="ambient-glow" />

      {/* Progress bar */}
      <div className="relative z-10 px-6 pt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-white/40 font-medium">
            Step {step + 1} of {steps.length}
          </span>
          <span className="text-xs text-white/40 font-medium">{steps[step]}</span>
        </div>
        <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-brand rounded-full"
            animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Step content */}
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
              <div className="flex flex-col items-center text-center pt-12">
                <div className="w-24 h-24 rounded-full bg-gradient-brand flex items-center justify-center mb-8 shadow-glow overflow-hidden">
                  <Image src="/jefit-logo.png" alt="JEFIT" width={96} height={96} className="object-cover" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">
                  {user?.displayName ? (
                    <>Hello {user.displayName.split(' ')[0]}! 👋</>
                  ) : (
                    <>Welcome to <span className="gradient-text">JEFIT</span></>
                  )}
                </h1>
                <p className="text-white/50 text-lg max-w-sm leading-relaxed">
                  {user?.displayName
                    ? "Let's build your perfect workout plan in just a few steps."
                    : "Your personal AI-powered fitness companion. Let's build your perfect workout plan in just a few steps."}
                </p>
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
                  ] as const).map((t) => (
                    <button
                      key={t.value}
                      onClick={() => toggleTarget(t.value)}
                      className={`p-4 rounded-2xl border text-center transition-all duration-300 ${targetAreas.includes(t.value)
                        ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                        : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      <div className="text-3xl mb-2">{t.icon}</div>
                      <div className="font-medium text-white text-sm">{t.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 7 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Schedule</h2>
                <p className="text-white/40 mb-8">How much time can you dedicate?</p>

                <div className="mb-8">
                  <label className="text-sm text-white/60 mb-4 block">Time per workout</label>
                  <div className="grid grid-cols-4 gap-3">
                    {[15, 30, 45, 60].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTimeAvailability(t)}
                        className={`py-4 rounded-2xl border text-center transition-all duration-300 ${timeAvailability === t
                          ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                          : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                          }`}
                      >
                        <div className="text-xl font-bold text-white">{t}</div>
                        <div className="text-xs text-white/40">min</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-white/60 mb-4 block">Workouts per week</label>
                  <div className="grid grid-cols-4 gap-3">
                    {[3, 4, 5, 6].map((d) => (
                      <button
                        key={d}
                        onClick={() => setWeeklyFrequency(d)}
                        className={`py-4 rounded-2xl border text-center transition-all duration-300 ${weeklyFrequency === d
                          ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                          : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                          }`}
                      >
                        <div className="text-xl font-bold text-white">{d}</div>
                        <div className="text-xs text-white/40">days</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 8 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Dietary Preference</h2>
                <p className="text-white/40 mb-8">Optional - helps us personalize tips</p>
                <div className="space-y-3">
                  {([
                    { value: "non_veg", label: "Non-Vegetarian", icon: "🍖", desc: "Includes all food types" },
                    { value: "veg", label: "Vegetarian", icon: "🥗", desc: "No meat or fish" },
                    { value: "vegan", label: "Vegan", icon: "🌱", desc: "No animal products" },
                    { value: "none", label: "Skip", icon: "⏭️", desc: "I'll decide later" },
                  ] as const).map((d) => (
                    <button
                      key={d.value}
                      onClick={() => setDietaryPref(d.value)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${dietaryPref === d.value
                        ? "border-brand-500/50 bg-brand-500/10 shadow-glow/10"
                        : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{d.icon}</span>
                        <div>
                          <div className="font-semibold text-white">{d.label}</div>
                          <div className="text-sm text-white/40">{d.desc}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* NEW PREMIUM STEPS */}
            {step === 9 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">What&apos;s Your Goal?</h2>
                <p className="text-white/40 mb-8">This helps us build your progress curve</p>
                <div className="space-y-4">
                  {([
                    { value: "lose_weight" as const, label: "Lose Weight", icon: "🔥", desc: "Burn fat and get lean", gradient: "from-orange-500 to-red-500" },
                    { value: "gain_muscle" as const, label: "Gain Muscle", icon: "💪", desc: "Build strength and mass", gradient: "from-blue-500 to-purple-500" },
                    { value: "maintain" as const, label: "Maintain", icon: "⚖️", desc: "Stay at current weight", gradient: "from-green-500 to-emerald-500" },
                  ]).map((g) => (
                    <button
                      key={g.value}
                      onClick={() => setGoalType(g.value)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden ${goalType === g.value
                          ? "border-brand-500/50 bg-brand-500/10"
                          : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                    >
                      {goalType === g.value && (
                        <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-br ${g.gradient} rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2`} />
                      )}
                      <div className="flex items-center gap-4 relative z-10">
                        <div className="text-3xl">{g.icon}</div>
                        <div>
                          <div className="font-bold text-white text-lg">{g.label}</div>
                          <div className="text-sm text-white/40">{g.desc}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 10 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Target Weight</h2>
                <p className="text-white/40 mb-8">Set your goal weight</p>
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
                            : "You're already at your target! 🎉"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 11 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Timeline</h2>
                <p className="text-white/40 mb-8">When do you want to reach your goal?</p>

                <div className="space-y-4 mb-8">
                  <div className="glass-card p-5">
                    <p className="text-sm text-white/40 mb-2">Start Date</p>
                    <input
                      type="date"
                      value={timelineStart}
                      onChange={(e) => setTimelineStart(e.target.value)}
                      className="w-full bg-transparent text-white text-lg font-semibold outline-none"
                    />
                  </div>
                  <div className="glass-card p-5">
                    <p className="text-sm text-white/40 mb-2">End Date</p>
                    <input
                      type="date"
                      value={timelineEnd}
                      onChange={(e) => setTimelineEnd(e.target.value)}
                      className="w-full bg-transparent text-white text-lg font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-white mb-3">Workout Frequency</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[3, 5, 6].map((d) => (
                      <button
                        key={d}
                        onClick={() => setPlanFrequency(d)}
                        className={`py-5 rounded-2xl border text-center transition-all duration-300 relative overflow-hidden ${planFrequency === d
                            ? "border-brand-500/50 bg-brand-500/10"
                            : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                          }`}
                      >
                        <div className="text-2xl font-bold text-white">{d}</div>
                        <div className="text-xs text-white/40 mt-1">days/week</div>
                        <div className="text-[10px] text-white/25 mt-0.5">
                          {d === 3 ? "Steady" : d === 5 ? "Moderate" : "Intense"}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Validation error */}
      {validationError && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 px-6 pb-3"
        >
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
            {validationError}
          </div>
        </motion.div>
      )}

      {/* Navigation buttons */}
      <div className="relative z-10 px-6 pb-8 flex gap-3">
        {step > 0 && (
          <button onClick={prev} className="btn-secondary flex-shrink-0 !px-6">
            Back
          </button>
        )}
        <button
          onClick={isLastStep ? handleComplete : next}
          className="btn-primary flex-1"
        >
          {step === 0 ? "Get Started" : isLastStep ? "Create My Plan" : "Continue"}
        </button>
      </div>
    </div>
  );
}
