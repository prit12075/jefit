"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };
const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };

interface NotifSettings {
    workoutReminders: boolean;
    restDayReminders: boolean;
    achievementAlerts: boolean;
    weeklyReport: boolean;
    reminderTime: string;
}

const defaultSettings: NotifSettings = {
    workoutReminders: true,
    restDayReminders: false,
    achievementAlerts: true,
    weeklyReport: true,
    reminderTime: "08:00",
};

export default function NotificationsPage() {
    const router = useRouter();
    const [settings, setSettings] = useState<NotifSettings>(defaultSettings);

    useEffect(() => {
        const saved = localStorage.getItem("jefit_notif_settings");
        if (saved) setSettings(JSON.parse(saved));
    }, []);

    const toggle = (key: keyof NotifSettings) => {
        const updated = { ...settings, [key]: !settings[key] };
        setSettings(updated);
        localStorage.setItem("jefit_notif_settings", JSON.stringify(updated));
    };

    const setTime = (time: string) => {
        const updated = { ...settings, reminderTime: time };
        setSettings(updated);
        localStorage.setItem("jefit_notif_settings", JSON.stringify(updated));
    };

    const iconMap: Record<string, React.ReactNode> = {
        workoutReminders: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0090ff" strokeWidth="1.8" strokeLinecap="round"><path d="M17.5 4.5c1 0 2 1 2 2v11c0 1-1 2-2 2" /><path d="M6.5 4.5c-1 0-2 1-2 2v11c0 1 1 2 2 2" /><line x1="6.5" y1="12" x2="17.5" y2="12" /></svg>,
        restDayReminders: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>,
        achievementAlerts: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></svg>,
        weeklyReport: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
    };

    const items: { key: keyof NotifSettings; label: string; desc: string }[] = [
        { key: "workoutReminders", label: "Workout Reminders", desc: "Get notified before your scheduled workout" },
        { key: "restDayReminders", label: "Rest Day Reminders", desc: "Stay active even on rest days" },
        { key: "achievementAlerts", label: "Achievement Alerts", desc: "Celebrate your milestones" },
        { key: "weeklyReport", label: "Weekly Report", desc: "Receive a summary of your progress" },
    ];

    return (
        <div className="min-h-screen" style={{ background: "var(--background)" }}>
            <div className="ambient-glow" />
            <div className="page-container relative z-10 page-enter">
                <motion.div variants={stagger} initial="hidden" animate="show">
                    {/* Header */}
                    <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
                        <motion.button whileTap={{ scale: 0.95 }} onClick={() => router.back()} className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                        </motion.button>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Notifications</h1>
                            <p className="text-white/40 text-sm">Manage your reminders</p>
                        </div>
                    </motion.div>

                    {/* Toggles */}
                    <div className="space-y-3">
                        {items.map((item) => (
                            <motion.div
                                key={item.key}
                                variants={fadeUp}
                                className="glass-card p-4 flex items-center gap-4"
                            >
                                <div className="w-11 h-11 rounded-xl bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                                    {iconMap[item.key]}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-white">{item.label}</p>
                                    <p className="text-xs text-white/30 mt-0.5">{item.desc}</p>
                                </div>
                                <motion.button
                                    onClick={() => toggle(item.key)}
                                    whileTap={{ scale: 0.95 }}
                                    className="toggle-switch"
                                    data-active={String(settings[item.key])}
                                >
                                    <span className="toggle-knob" />
                                </motion.button>
                            </motion.div>
                        ))}
                    </div>

                    {/* Reminder time */}
                    <motion.div variants={fadeUp} className="glass-card p-5 mt-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">Reminder Time</p>
                                <p className="text-xs text-white/30 mt-0.5">When to send workout reminders</p>
                            </div>
                            <input
                                type="time"
                                value={settings.reminderTime}
                                onChange={(e) => setTime(e.target.value)}
                                className="bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-brand-500/50"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
