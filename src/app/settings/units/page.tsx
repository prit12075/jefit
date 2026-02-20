"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useUnits } from "@/context/UnitsContext";

const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };
const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };

type UnitSystem = "metric" | "imperial";

export default function UnitsPage() {
    const router = useRouter();
    const { unitSystem, setUnitSystem, formatWeight, formatHeight } = useUnits();

    return (
        <div className="min-h-screen" style={{ background: "var(--background)" }}>
            <div className="ambient-glow" />
            <div className="page-container relative z-10 page-enter">
                <motion.div variants={stagger} initial="hidden" animate="show">
                    <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
                        <motion.button whileTap={{ scale: 0.95 }} onClick={() => router.back()} className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                        </motion.button>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Units</h1>
                            <p className="text-white/40 text-sm">Choose your measurement system</p>
                        </div>
                    </motion.div>

                    <div className="space-y-3">
                        {[
                            { value: "metric" as UnitSystem, label: "Metric", desc: "Kilograms, Centimeters", icon: "🇪🇺" },
                            { value: "imperial" as UnitSystem, label: "Imperial", desc: "Pounds, Feet & Inches", icon: "🇺🇸" },
                        ].map((opt) => (
                            <motion.button
                                key={opt.value}
                                variants={fadeUp}
                                onClick={() => setUnitSystem(opt.value)}
                                whileTap={{ scale: 0.98 }}
                                whileHover={{ scale: 1.01 }}
                                className={`w-full glass-card p-5 flex items-center gap-4 text-left transition-all duration-300 ${unitSystem === opt.value ? "border-brand-500/40 bg-brand-500/5" : ""
                                    }`}
                            >
                                <div className="w-12 h-12 rounded-xl bg-white/[0.05] flex items-center justify-center text-2xl">
                                    {opt.icon}
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-white">{opt.label}</p>
                                    <p className="text-xs text-white/30 mt-0.5">{opt.desc}</p>
                                </div>
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${unitSystem === opt.value ? "border-brand-500 bg-brand-500" : "border-white/20"
                                    }`}>
                                    {unitSystem === opt.value && (
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    )}
                                </div>
                            </motion.button>
                        ))}
                    </div>

                    {/* Unit examples - uses real conversion */}
                    <motion.div variants={fadeUp} className="glass-card p-5 mt-6">
                        <p className="text-sm font-semibold text-white mb-4">Preview</p>
                        <div className="space-y-3">
                            {[
                                { label: "Weight", value: formatWeight(70) },
                                { label: "Height", value: formatHeight(175) },
                                { label: "Target Weight", value: formatWeight(65) },
                            ].map((row) => (
                                <div key={row.label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                                    <span className="text-sm text-white/40">{row.label}</span>
                                    <span className="text-sm font-medium text-white">{row.value}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
