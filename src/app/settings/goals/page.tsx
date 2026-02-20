"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { FitnessGoal } from "@/types";

const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };
const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };

const goalOptions: { value: FitnessGoal; label: string; icon: string }[] = [
    { value: "lose_weight", label: "Lose Weight", icon: "🔥" },
    { value: "build_muscle", label: "Build Muscle", icon: "💪" },
    { value: "maintain_fitness", label: "Maintain", icon: "⚖️" },
    { value: "increase_stamina", label: "Stamina", icon: "🫁" },
    { value: "improve_flexibility", label: "Flexibility", icon: "🤸" },
];

export default function GoalsPage() {
    const router = useRouter();
    const { profile, setProfile } = useApp();
    const [goal, setGoal] = useState<FitnessGoal>(profile?.fitnessGoal || "build_muscle");
    const [targetWeight, setTargetWeight] = useState(String(profile?.targetWeight || profile?.weight || 70));
    const [calorieTarget, setCalorieTarget] = useState("2000");
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const savedCal = localStorage.getItem("jefit_calorie_target");
        if (savedCal) setCalorieTarget(savedCal);
    }, []);

    const handleSave = () => {
        if (profile) {
            setProfile({
                ...profile,
                fitnessGoal: goal,
                targetWeight: parseInt(targetWeight) || profile.weight,
            });
            localStorage.setItem("jefit_calorie_target", calorieTarget);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        }
    };

    return (
        <div className="min-h-screen bg-surface">
            <div className="ambient-glow" />
            <div className="page-container relative z-10 page-enter">
                <motion.div variants={stagger} initial="hidden" animate="show">
                    <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
                        <motion.button whileTap={{ scale: 0.95 }} onClick={() => router.back()} className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                        </motion.button>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Goals</h1>
                            <p className="text-white/40 text-sm">Update your fitness goals</p>
                        </div>
                    </motion.div>

                    {/* Goal selection */}
                    <motion.div variants={fadeUp} className="mb-6">
                        <p className="text-sm font-semibold text-white mb-3">Fitness Goal</p>
                        <div className="grid grid-cols-2 gap-3">
                            {goalOptions.map((opt) => (
                                <motion.button
                                    key={opt.value}
                                    onClick={() => setGoal(opt.value)}
                                    whileTap={{ scale: 0.97 }}
                                    whileHover={{ scale: 1.01 }}
                                    className={`p-4 rounded-2xl border text-left transition-all duration-300 ${goal === opt.value
                                            ? "border-brand-500/40 bg-brand-500/10"
                                            : "border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.05]"
                                        }`}
                                >
                                    <div className="text-2xl mb-2">{opt.icon}</div>
                                    <p className={`text-sm font-medium ${goal === opt.value ? "text-brand-400" : "text-white/60"}`}>
                                        {opt.label}
                                    </p>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Target weight */}
                    <motion.div variants={fadeUp} className="glass-card p-5 mb-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">Target Weight</p>
                                <p className="text-xs text-white/30 mt-0.5">Current: {profile?.weight || "—"} kg</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    value={targetWeight}
                                    onChange={(e) => setTargetWeight(e.target.value)}
                                    className="w-20 text-right bg-white/[0.05] border border-white/[0.08] rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-brand-500/50"
                                />
                                <span className="text-white/30 text-sm">kg</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Daily calorie target */}
                    <motion.div variants={fadeUp} className="glass-card p-5 mb-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">Daily Calorie Target</p>
                                <p className="text-xs text-white/30 mt-0.5">Recommended for your goal</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    value={calorieTarget}
                                    onChange={(e) => setCalorieTarget(e.target.value)}
                                    className="w-24 text-right bg-white/[0.05] border border-white/[0.08] rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-brand-500/50"
                                />
                                <span className="text-white/30 text-sm">cal</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Save */}
                    <motion.div variants={fadeUp}>
                        <motion.button whileTap={{ scale: 0.98 }} whileHover={{ scale: 1.01 }} onClick={handleSave} className="btn-primary w-full">
                            {saved ? "✓ Saved!" : "Save Changes"}
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
