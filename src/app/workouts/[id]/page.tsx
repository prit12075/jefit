"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getExerciseById, categoryInfo } from "@/data/exercises";
import BottomNav from "@/components/BottomNav";
import ExerciseIllustration from "@/components/ExerciseIllustration";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-500/20 text-green-400",
  intermediate: "bg-yellow-500/20 text-yellow-400",
  advanced: "bg-red-500/20 text-red-400",
};

export default function ExerciseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const exercise = getExerciseById(params.id as string);

  if (!exercise) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🤷</div>
          <p className="text-white/40">Exercise not found</p>
          <button onClick={() => router.back()} className="btn-secondary mt-4 !py-2 !px-4 text-sm">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Extract YouTube video ID for embed
  const videoId = exercise.videoUrl.match(/(?:v=|\/)([\w-]{11})/)?.[1];

  return (
    <div className="min-h-screen bg-surface">
      <div className="ambient-glow" />
      <div className="page-container relative z-10">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          {/* Back button */}
          <motion.button
            variants={fadeUp}
            onClick={() => router.back()}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-6"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back
          </motion.button>

          {/* Video embed */}
          <motion.div variants={fadeUp} className="mb-6">
            {videoId ? (
              <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/[0.08] bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                  title={exercise.name}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="w-full aspect-video rounded-3xl border border-white/[0.08] bg-white/[0.03] flex items-center justify-center">
                <div className="text-center flex flex-col items-center">
                  <div className="w-20 h-20 rounded-2xl border border-white/[0.08] bg-white/[0.04] flex items-center justify-center mb-2">
                    <ExerciseIllustration
                      exerciseId={exercise.id}
                      exerciseName={exercise.name}
                      category={exercise.category}
                      size={56}
                      videoUrl={exercise.videoUrl}
                    />
                  </div>
                  <p className="text-white/30 text-sm">Video placeholder</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Exercise title & meta */}
          <motion.div variants={fadeUp} className="mb-6">
            <h1 className="text-3xl font-bold text-white mb-3">{exercise.name}</h1>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${difficultyColor[exercise.difficulty]}`}>
                {exercise.difficulty}
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/[0.06] text-white/50">
                {categoryInfo[exercise.category]?.label}
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/[0.06] text-white/50">
                {exercise.duration} min
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/[0.06] text-white/50">
                ~{exercise.caloriesPerMinute * exercise.duration} cal
              </span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-4">
            <h2 className="font-semibold text-white mb-2">About</h2>
            <p className="text-sm text-white/50 leading-relaxed">{exercise.description}</p>
          </motion.div>

          {/* Target muscles */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-4">
            <h2 className="font-semibold text-white mb-3">Target Muscles</h2>
            <div className="flex flex-wrap gap-2">
              {exercise.targetMuscles.map((m) => (
                <span key={m} className="px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-medium border border-brand-500/20">
                  {m}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Equipment */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-4">
            <h2 className="font-semibold text-white mb-3">Equipment Needed</h2>
            <div className="flex flex-wrap gap-2">
              {exercise.equipment.map((eq) => (
                <span key={eq} className="px-3 py-1.5 rounded-full bg-white/[0.06] text-white/60 text-xs font-medium border border-white/[0.08]">
                  {eq === "no_equipment" ? "None (Bodyweight)" : eq.replace("_", " ")}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Instructions */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-4">
            <h2 className="font-semibold text-white mb-3">Step-by-Step Instructions</h2>
            <div className="space-y-3">
              {exercise.instructions.map((inst, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">{inst}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form tips */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-4">
            <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-green-400">✓</span> Form Tips
            </h2>
            <ul className="space-y-2">
              {exercise.formTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/50">
                  <span className="text-green-400 mt-0.5">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Common mistakes */}
          <motion.div variants={fadeUp} className="glass-card p-5 mb-4">
            <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-red-400">✕</span> Common Mistakes
            </h2>
            <ul className="space-y-2">
              {exercise.commonMistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/50">
                  <span className="text-red-400 mt-0.5">•</span>
                  {mistake}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
      <BottomNav />
    </div>
  );
}
