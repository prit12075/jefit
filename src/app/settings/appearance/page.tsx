"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import { useEffect, useState } from "react";

const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };
const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };

type ThemeName = "dark" | "midnight" | "amoled";
type AccentColor = "blue" | "purple" | "lime" | "coral";

const themes: { value: ThemeName; label: string; bg: string; preview: string }[] = [
    { value: "dark", label: "Dark", bg: "bg-[#0a0a14]", preview: "Dark with subtle gradients" },
    { value: "midnight", label: "Midnight Blue", bg: "bg-[#0a1028]", preview: "Deep blue undertones" },
    { value: "amoled", label: "AMOLED Black", bg: "bg-black", preview: "True black for OLED displays" },
];

const accents: { value: AccentColor; label: string; color: string; tw: string }[] = [
    { value: "blue", label: "Electric Blue", color: "#0090ff", tw: "bg-[#0090ff]" },
    { value: "purple", label: "Neon Purple", color: "#a855f7", tw: "bg-[#a855f7]" },
    { value: "lime", label: "Acid Lime", color: "#c8ff00", tw: "bg-[#c8ff00]" },
    { value: "coral", label: "Hot Coral", color: "#ff6b6b", tw: "bg-[#ff6b6b]" },
];

export default function AppearancePage() {
    const router = useRouter();
    const { theme, accentColor, setTheme, setAccentColor } = useTheme();
    const [haptic, setHaptic] = useState(true);

    // Local preview state — changes here are live-previewed but not "saved" until Apply
    const [previewTheme, setPreviewTheme] = useState<ThemeName>(theme);
    const [previewAccent, setPreviewAccent] = useState<AccentColor>(accentColor);
    const [hasChanges, setHasChanges] = useState(false);
    const [showSaved, setShowSaved] = useState(false);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("jefit_appearance") || "{}");
        setHaptic(saved.haptic ?? true);
    }, []);

    // Sync preview state when context changes (initial load)
    useEffect(() => {
        setPreviewTheme(theme);
        setPreviewAccent(accentColor);
    }, [theme, accentColor]);

    // Live-preview theme changes
    const handleThemePreview = (t: ThemeName) => {
        setPreviewTheme(t);
        setTheme(t); // Apply live preview
        setHasChanges(t !== theme || previewAccent !== accentColor);
        setHasChanges(true);
    };

    const handleAccentPreview = (a: AccentColor) => {
        setPreviewAccent(a);
        setAccentColor(a); // Apply live preview
        setHasChanges(true);
    };

    const toggleHaptic = () => {
        const saved = JSON.parse(localStorage.getItem("jefit_appearance") || "{}");
        const nextValue = !haptic;
        localStorage.setItem("jefit_appearance", JSON.stringify({ ...saved, haptic: nextValue }));
        setHaptic(nextValue);
    };

    const handleApply = () => {
        // The ThemeContext already persists to localStorage when setTheme/setAccentColor are called,
        // so we just need to mark as saved and show the toast
        setHasChanges(false);
        setShowSaved(true);
        setTimeout(() => setShowSaved(false), 2200);
    };

    return (
        <div className="min-h-screen" style={{ background: "var(--background)" }}>
            <div className="ambient-glow" />
            <div className="page-container relative z-10 page-enter">
                <motion.div variants={stagger} initial="hidden" animate="show">
                    <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
                        <button onClick={() => router.back()} className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Appearance</h1>
                            <p className="text-white/40 text-sm">Customize your experience</p>
                        </div>
                    </motion.div>

                    {/* Theme */}
                    <motion.div variants={fadeUp} className="mb-6">
                        <p className="text-sm font-semibold text-white mb-3">Theme</p>
                        <div className="space-y-2">
                            {themes.map((t) => (
                                <motion.button
                                    key={t.value}
                                    onClick={() => handleThemePreview(t.value)}
                                    whileTap={{ scale: 0.98 }}
                                    className={`w-full p-4 rounded-2xl border flex items-center gap-4 text-left transition-all duration-300 ${previewTheme === t.value
                                        ? "border-brand-500/40 bg-brand-500/5"
                                        : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]"
                                        }`}
                                >
                                    <div className={`w-10 h-10 rounded-xl ${t.bg} border border-white/[0.1]`} />
                                    <div className="flex-1">
                                        <p className="font-medium text-white text-sm">{t.label}</p>
                                        <p className="text-xs text-white/30">{t.preview}</p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${previewTheme === t.value ? "border-brand-500 bg-brand-500" : "border-white/20"
                                        }`}>
                                        {previewTheme === t.value && <div className="w-2 h-2 rounded-full bg-white" />}
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                    {/* Accent color */}
                    <motion.div variants={fadeUp} className="mb-6">
                        <p className="text-sm font-semibold text-white mb-3">Accent Color</p>
                        <div className="flex gap-3">
                            {accents.map((a) => (
                                <motion.button
                                    key={a.value}
                                    onClick={() => handleAccentPreview(a.value)}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex-1 flex flex-col items-center gap-2"
                                >
                                    <div className={`w-12 h-12 rounded-full ${a.tw} transition-all duration-300 ${previewAccent === a.value ? "ring-2 ring-offset-2 ring-offset-surface scale-110" : ""
                                        }`} style={previewAccent === a.value ? { boxShadow: `0 0 20px ${a.color}60` } : {}} />
                                    <span className={`text-[10px] font-medium ${previewAccent === a.value ? "text-white" : "text-white/30"}`}>
                                        {a.label}
                                    </span>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Haptic feedback */}
                    <motion.div variants={fadeUp} className="glass-card p-5 mb-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">Haptic Feedback</p>
                                <p className="text-xs text-white/30 mt-0.5">Vibration on button presses</p>
                            </div>
                            <button
                                onClick={toggleHaptic}
                                className="toggle-switch"
                                data-active={String(haptic)}
                            >
                                <span className="toggle-knob" />
                            </button>
                        </div>
                    </motion.div>

                    {/* Apply Button */}
                    <motion.div variants={fadeUp}>
                        <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={handleApply}
                            className={`btn-primary w-full !py-4 flex items-center justify-center gap-2 text-base font-semibold transition-all duration-300 ${!hasChanges && !showSaved
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                                }`}
                            disabled={!hasChanges && !showSaved}
                        >
                            {showSaved ? (
                                <motion.div
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="flex items-center gap-2"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Settings Saved!
                                </motion.div>
                            ) : (
                                <>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                                        <polyline points="17 21 17 13 7 13 7 21" />
                                        <polyline points="7 3 7 8 15 8" />
                                    </svg>
                                    Apply Changes
                                </>
                            )}
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Success Toast */}
            <AnimatePresence>
                {showSaved && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-2xl bg-green-500/15 border border-green-500/30 backdrop-blur-xl shadow-xl"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>
                            <p className="text-sm font-medium text-green-400">Appearance settings applied successfully!</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
