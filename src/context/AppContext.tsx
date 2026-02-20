"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { UserProfile, UserStats, ProgressEntry, WeeklyPlan } from "@/types";
import { generateWeeklyPlan } from "@/lib/planGenerator";

interface AppContextType {
  profile: UserProfile | null;
  setProfile: (p: UserProfile) => void;
  stats: UserStats;
  setStats: (s: UserStats) => void;
  weeklyPlan: WeeklyPlan | null;
  setWeeklyPlan: (p: WeeklyPlan) => void;
  completedToday: string[];
  markExerciseComplete: (exerciseId: string) => void;
  addProgressEntry: (entry: ProgressEntry) => void;
  isOnboarded: boolean;
  generatePlan: () => void;
}

const defaultStats: UserStats = {
  currentStreak: 0,
  longestStreak: 0,
  totalWorkouts: 0,
  totalCaloriesBurned: 0,
  totalMinutes: 0,
  progressHistory: [],
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [stats, setStatsState] = useState<UserStats>(defaultStats);
  const [weeklyPlan, setWeeklyPlanState] = useState<WeeklyPlan | null>(null);
  const [completedToday, setCompletedToday] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("jefit_profile");
      const savedStats = localStorage.getItem("jefit_stats");
      const savedPlan = localStorage.getItem("jefit_plan");
      const savedCompleted = localStorage.getItem("jefit_completed_today");

      if (savedProfile) setProfileState(JSON.parse(savedProfile));
      if (savedStats) setStatsState(JSON.parse(savedStats));
      if (savedPlan) setWeeklyPlanState(JSON.parse(savedPlan));
      if (savedCompleted) setCompletedToday(JSON.parse(savedCompleted));
    } catch { }
    setLoaded(true);
  }, []);

  const setProfile = (p: UserProfile) => {
    setProfileState(p);
    localStorage.setItem("jefit_profile", JSON.stringify(p));
  };

  const setStats = (s: UserStats) => {
    setStatsState(s);
    localStorage.setItem("jefit_stats", JSON.stringify(s));
  };

  const setWeeklyPlan = (p: WeeklyPlan) => {
    setWeeklyPlanState(p);
    localStorage.setItem("jefit_plan", JSON.stringify(p));
  };

  const markExerciseComplete = (exerciseId: string) => {
    const updated = [...completedToday, exerciseId];
    setCompletedToday(updated);
    localStorage.setItem("jefit_completed_today", JSON.stringify(updated));
  };

  const addProgressEntry = (entry: ProgressEntry) => {
    const updated = {
      ...stats,
      totalWorkouts: stats.totalWorkouts + (entry.workoutCompleted ? 1 : 0),
      totalCaloriesBurned: stats.totalCaloriesBurned + entry.caloriesBurned,
      totalMinutes: stats.totalMinutes + entry.workoutDuration,
      currentStreak: entry.workoutCompleted ? stats.currentStreak + 1 : 0,
      longestStreak: entry.workoutCompleted
        ? Math.max(stats.longestStreak, stats.currentStreak + 1)
        : stats.longestStreak,
      progressHistory: [...stats.progressHistory, entry],
    };
    setStats(updated);
  };

  const generatePlan = () => {
    if (profile) {
      const plan = generateWeeklyPlan(profile);
      setWeeklyPlan(plan);
    }
  };

  const isOnboarded = !!profile;

  if (!loaded) return null;

  return (
    <AppContext.Provider
      value={{
        profile,
        setProfile,
        stats,
        setStats,
        weeklyPlan,
        setWeeklyPlan,
        completedToday,
        markExerciseComplete,
        addProgressEntry,
        isOnboarded,
        generatePlan,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
