"use client";

import { useEffect, useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Notification {
  id: string;
  title: string;
  body: string;
  icon: string;
  type: "reminder" | "streak" | "achievement" | "missed";
}

const defaultSettings = {
  workoutReminders: true,
  restDayReminders: false,
  achievementAlerts: true,
  weeklyReport: true,
};

export default function NotificationManager() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const hasChecked = useRef(false);

  const dismiss = useCallback((id: string) => {
    setDismissed((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 300);
  }, []);

  useEffect(() => {
    if (hasChecked.current) return;
    hasChecked.current = true;

    const now = new Date();
    const hours = now.getHours();
    const todayKey = now.toISOString().split("T")[0];
    const shownToday = localStorage.getItem("jefit_notif_shown_" + todayKey);
    const storedSettings = localStorage.getItem("jefit_notif_settings");
    const settings = storedSettings ? { ...defaultSettings, ...JSON.parse(storedSettings) } : defaultSettings;

    if (shownToday) return;

    const newNotifs: Notification[] = [];

    // Morning workout reminder
    if (settings.workoutReminders && hours >= 7 && hours < 11) {
      newNotifs.push({
        id: "morning-reminder",
        title: "Time to train! 💪",
        body: "Your workout is ready. Start your day strong!",
        icon: "🏋️",
        type: "reminder",
      });
    }

    // Afternoon nudge
    if (settings.workoutReminders && hours >= 14 && hours < 18) {
      newNotifs.push({
        id: "afternoon-reminder",
        title: "Don't forget your workout",
        body: "You haven't trained today yet. Keep your streak going!",
        icon: "⏰",
        type: "reminder",
      });
    }

    // Streak reminder
    const statsStr = localStorage.getItem("jefit_stats");
    if (settings.achievementAlerts && statsStr) {
      try {
        const stats = JSON.parse(statsStr);
        if (stats.currentStreak >= 3) {
          newNotifs.push({
            id: "streak-" + todayKey,
            title: `${stats.currentStreak}-day streak! 🔥`,
            body: "Keep it up! You're on fire!",
            icon: "🔥",
            type: "streak",
          });
        }
      } catch {}
    }

    if (newNotifs.length > 0) {
      setNotifications(newNotifs);
      localStorage.setItem("jefit_notif_shown_" + todayKey, "true");
    }

    localStorage.setItem("jefit_notif_settings", JSON.stringify(settings));
  }, []);

  const visible = notifications.filter((n) => !dismissed.has(n.id));

  if (visible.length === 0) return null;

  return (
    <div className="fixed top-4 left-0 right-0 z-[200] flex flex-col items-center gap-2 px-4 pointer-events-none">
      <AnimatePresence>
        {visible.map((notif) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="pointer-events-auto w-full max-w-md"
          >
            <div className="glass-card p-4 flex items-start gap-3 shadow-xl border-white/[0.12]">
              <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-xl flex-shrink-0">
                {notif.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{notif.title}</p>
                <p className="text-xs text-white/40 mt-0.5">{notif.body}</p>
              </div>
              <button
                onClick={() => dismiss(notif.id)}
                className="text-white/20 hover:text-white/50 transition-colors flex-shrink-0 mt-0.5"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
