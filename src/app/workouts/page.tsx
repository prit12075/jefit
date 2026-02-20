"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import { exercises, categoryInfo, getExercisesByCategory } from "@/data/exercises";
import { Exercise, WorkoutCategory } from "@/types";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } };
const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

const categories: { value: string; label: string }[] = [
  { value: "all", label: "All" },
  { value: "strength", label: "Strength" },
  { value: "cardio", label: "Cardio" },
  { value: "hiit", label: "HIIT" },
  { value: "yoga", label: "Yoga" },
  { value: "stretching", label: "Stretching" },
  { value: "mobility", label: "Mobility" },
];

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-500/20 text-green-400",
  intermediate: "bg-yellow-500/20 text-yellow-400",
  advanced: "bg-red-500/20 text-red-400",
};

export default function WorkoutsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = exercises.filter((ex) => {
    const matchesCategory = selectedCategory === "all" || ex.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.targetMuscles.some((m) => m.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-surface">
      <div className="ambient-glow" />
      <div className="page-container relative z-10">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="mb-6">
            <h1 className="text-3xl font-bold text-white">Exercise Library</h1>
            <p className="text-white/40 text-sm mt-1">{exercises.length} exercises available</p>
          </motion.div>

          {/* Search */}
          <motion.div variants={fadeUp} className="mb-5">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search exercises or muscles..."
                className="input-field !pl-12"
              />
            </div>
          </motion.div>

          {/* Category chips */}
          <motion.div variants={fadeUp} className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`flex-shrink-0 ${
                  selectedCategory === cat.value ? "chip-active" : "chip"
                }`}
              >
                {cat.value !== "all" && categoryInfo[cat.value]?.icon}{" "}
                {cat.label}
              </button>
            ))}
          </motion.div>

          {/* Category cards (shown when "all" and no search) */}
          {selectedCategory === "all" && searchQuery === "" && (
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3 mb-8">
              {Object.entries(categoryInfo).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className="glass-card-hover p-4 text-left relative overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${info.gradient} rounded-full blur-2xl opacity-20 -translate-y-1/4 translate-x-1/4`} />
                  <div className="relative z-10">
                    <div className="text-2xl mb-2">{info.icon}</div>
                    <div className="font-semibold text-white text-sm">{info.label}</div>
                    <div className="text-xs text-white/40 mt-1">{info.count} exercises</div>
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {/* Exercise list */}
          <motion.div variants={fadeUp}>
            {(selectedCategory !== "all" || searchQuery !== "") && (
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title text-lg">
                  {selectedCategory === "all" ? "Results" : categoryInfo[selectedCategory]?.label}
                </h2>
                <span className="text-sm text-white/30">{filtered.length} exercises</span>
              </div>
            )}
            <div className="space-y-3">
              {filtered.map((ex) => (
                <ExerciseCard key={ex.id} exercise={ex} />
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-4xl mb-3">🔍</div>
                  <p className="text-white/40">No exercises found</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
      <BottomNav />
    </div>
  );
}

function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <Link href={`/workouts/${exercise.id}`}>
      <motion.div
        whileTap={{ scale: 0.98 }}
        className="glass-card-hover p-4 flex items-center gap-4"
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] flex items-center justify-center text-2xl flex-shrink-0">
          {categoryInfo[exercise.category]?.icon || "💪"}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white text-sm truncate">{exercise.name}</h3>
          <p className="text-xs text-white/40 mt-0.5 truncate">
            {exercise.targetMuscles.join(", ")}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${difficultyColor[exercise.difficulty]}`}>
              {exercise.difficulty}
            </span>
            <span className="text-[10px] text-white/30">{exercise.duration} min</span>
            {exercise.equipment[0] !== "no_equipment" && (
              <span className="text-[10px] text-white/30">
                {exercise.equipment[0].replace("_", " ")}
              </span>
            )}
          </div>
        </div>
        <svg className="w-5 h-5 text-white/20 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </motion.div>
    </Link>
  );
}
