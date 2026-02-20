"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { ProgressEntry } from "@/types";

interface CalendarProps {
  progressHistory: ProgressEntry[];
  currentStreak: number;
}

export default function CalendarTracker({ progressHistory, currentStreak }: CalendarProps) {
  const [monthOffset, setMonthOffset] = useState(0);

  const now = new Date();
  const viewDate = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthName = viewDate.toLocaleString("en-US", { month: "long", year: "numeric" });

  const completedDates = useMemo(() => {
    const set = new Set<string>();
    progressHistory.forEach((e) => {
      if (e.workoutCompleted) set.add(e.date);
    });
    return set;
  }, [progressHistory]);

  const missedDates = useMemo(() => {
    const set = new Set<string>();
    progressHistory.forEach((e) => {
      if (!e.workoutCompleted && e.date !== new Date().toISOString().split("T")[0]) {
        set.add(e.date);
      }
    });
    return set;
  }, [progressHistory]);

  // Build calendar grid
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().split("T")[0];

  const weeks: (number | null)[][] = [];
  let week: (number | null)[] = new Array(firstDay).fill(null);

  for (let d = 1; d <= daysInMonth; d++) {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length > 0) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  const getDateStr = (day: number) => {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  };

  const isToday = (day: number) => getDateStr(day) === today;
  const isCompleted = (day: number) => completedDates.has(getDateStr(day));
  const isMissed = (day: number) => missedDates.has(getDateStr(day));
  const isFuture = (day: number) => getDateStr(day) > today;
  const canGoNext = monthOffset < 0;

  return (
    <div className="glass-card p-5">
      {/* Streak header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-fire flex items-center justify-center shadow-lg">
            <span className="text-lg">🔥</span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{currentStreak} day streak</p>
            <p className="text-xs text-white/30">Keep it going!</p>
          </div>
        </div>
      </div>

      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setMonthOffset((o) => o - 1)}
          className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center hover:bg-white/[0.1] transition-all"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <span className="text-sm font-semibold text-white">{monthName}</span>
        <button
          onClick={() => canGoNext && setMonthOffset((o) => o + 1)}
          disabled={!canGoNext}
          className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center hover:bg-white/[0.1] transition-all disabled:opacity-20"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i} className="text-center text-[10px] font-medium text-white/20 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="space-y-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-1">
            {week.map((day, di) => (
              <div key={di} className="aspect-square flex items-center justify-center relative">
                {day !== null ? (
                  <motion.div
                    initial={false}
                    animate={{
                      scale: isToday(day) ? 1 : 1,
                      backgroundColor: isCompleted(day)
                        ? "rgba(0, 144, 255, 0.2)"
                        : isMissed(day)
                        ? "rgba(239, 68, 68, 0.1)"
                        : isToday(day)
                        ? "rgba(255, 255, 255, 0.08)"
                        : "transparent",
                    }}
                    className={`w-full h-full rounded-xl flex items-center justify-center relative ${
                      isFuture(day) ? "opacity-20" : ""
                    }`}
                  >
                    {isCompleted(day) && (
                      <div className="absolute inset-0 rounded-xl border border-brand-500/30" />
                    )}
                    {isToday(day) && (
                      <div className="absolute inset-0 rounded-xl ring-1 ring-white/20" />
                    )}
                    <span
                      className={`text-xs font-medium relative z-10 ${
                        isCompleted(day)
                          ? "text-brand-400"
                          : isMissed(day)
                          ? "text-red-400/60"
                          : isToday(day)
                          ? "text-white"
                          : "text-white/40"
                      }`}
                    >
                      {day}
                    </span>
                    {isCompleted(day) && (
                      <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-400" />
                    )}
                  </motion.div>
                ) : (
                  <div />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-white/[0.04]">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-brand-500/30 border border-brand-500/50" />
          <span className="text-[10px] text-white/30">Completed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
          <span className="text-[10px] text-white/30">Missed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-white/[0.08] ring-1 ring-white/20" />
          <span className="text-[10px] text-white/30">Today</span>
        </div>
      </div>
    </div>
  );
}
