import { UserProfile, Exercise, WeeklyPlan, WorkoutPlanDay, PlannedExercise } from "@/types";
import { exercises } from "@/data/exercises";

function filterExercises(profile: UserProfile): Exercise[] {
  return exercises.filter((ex) => {
    // Filter by equipment
    const hasEquipment =
      profile.equipment.includes("no_equipment") && ex.equipment.includes("no_equipment") ||
      ex.equipment.some((eq) => profile.equipment.includes(eq));

    // Filter by difficulty
    const difficultyMap: Record<string, number> = { beginner: 1, intermediate: 2, advanced: 3 };
    const userLevel = difficultyMap[profile.experienceLevel] || 1;
    const exerciseLevel = difficultyMap[ex.difficulty] || 1;
    const matchesDifficulty = exerciseLevel <= userLevel + 1;

    // Filter by workout preference
    const isGymExercise = ex.equipment.some((eq) => ["barbell", "machines"].includes(eq));
    const isHomeExercise = ex.equipment.some((eq) => ["no_equipment", "dumbbells", "resistance_bands"].includes(eq));
    const matchesPreference =
      profile.workoutPreference === "both" ||
      (profile.workoutPreference === "gym" && (isGymExercise || isHomeExercise)) ||
      (profile.workoutPreference === "home" && isHomeExercise);

    return hasEquipment && matchesDifficulty && matchesPreference;
  });
}

function getTargetMusclesForDay(dayIndex: number, profile: UserProfile): string[] {
  const targetAreas = profile.targetAreas;
  if (targetAreas.includes("full_body")) {
    const splits = [
      ["chest", "triceps", "shoulders"],
      ["back", "biceps"],
      ["quads", "hamstrings", "glutes", "calves"],
      ["shoulders", "core"],
      ["chest", "back"],
      ["legs", "glutes", "core"],
    ];
    return splits[dayIndex % splits.length];
  }

  const muscleMap: Record<string, string[]> = {
    chest: ["chest", "triceps"],
    back: ["back", "biceps"],
    legs: ["quads", "hamstrings", "glutes", "calves"],
    arms: ["biceps", "triceps", "forearms"],
    core: ["core"],
  };

  const allMuscles = targetAreas.flatMap((area) => muscleMap[area] || [area]);
  const musclesPerDay = Math.ceil(allMuscles.length / profile.weeklyFrequency);
  const start = (dayIndex * musclesPerDay) % allMuscles.length;
  return allMuscles.slice(start, start + musclesPerDay);
}

function pickExercises(
  available: Exercise[],
  targetMuscles: string[],
  count: number,
  profile: UserProfile
): Exercise[] {
  // Prioritize exercises that match target muscles
  const scored = available.map((ex) => {
    let score = 0;
    ex.targetMuscles.forEach((m) => {
      if (targetMuscles.includes(m)) score += 3;
    });
    // Prefer strength for muscle building, cardio for weight loss
    if (profile.fitnessGoal === "build_muscle" && ex.category === "strength") score += 2;
    if (profile.fitnessGoal === "lose_weight" && (ex.category === "cardio" || ex.category === "hiit")) score += 2;
    if (profile.fitnessGoal === "improve_flexibility" && (ex.category === "yoga" || ex.category === "stretching")) score += 2;
    if (profile.fitnessGoal === "increase_stamina" && (ex.category === "cardio" || ex.category === "hiit")) score += 2;
    return { exercise: ex, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // Pick top exercises, adding some variety
  const selected: Exercise[] = [];
  const usedIds = new Set<string>();

  for (const { exercise } of scored) {
    if (selected.length >= count) break;
    if (usedIds.has(exercise.id)) continue;
    usedIds.add(exercise.id);
    selected.push(exercise);
  }

  return selected;
}

function getSetsAndReps(profile: UserProfile, exercise: Exercise): { sets: number; reps: string; rest: number } {
  const goal = profile.fitnessGoal;
  const level = profile.experienceLevel;

  if (exercise.category === "cardio") {
    return { sets: 1, reps: `${exercise.duration} min`, rest: 60 };
  }
  if (exercise.category === "hiit") {
    return { sets: 3, reps: "30 sec", rest: 30 };
  }
  if (exercise.category === "yoga" || exercise.category === "stretching" || exercise.category === "mobility") {
    return { sets: 1, reps: `${exercise.duration} min`, rest: 15 };
  }

  // Strength exercises
  if (goal === "build_muscle") {
    const setsMap = { beginner: 3, intermediate: 4, advanced: 4 };
    return { sets: setsMap[level], reps: "8-12", rest: 90 };
  }
  if (goal === "lose_weight") {
    return { sets: 3, reps: "12-15", rest: 45 };
  }
  if (goal === "increase_stamina") {
    return { sets: 3, reps: "15-20", rest: 30 };
  }
  // maintain_fitness / improve_flexibility
  const setsMap = { beginner: 3, intermediate: 3, advanced: 4 };
  return { sets: setsMap[level], reps: "10-12", rest: 60 };
}

export function generateWeeklyPlan(profile: UserProfile): WeeklyPlan {
  const available = filterExercises(profile);
  const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const labelPatterns: Record<number, string[]> = {
    3: ["Push", "Pull", "Legs"],
    4: ["Upper Body", "Lower Body", "Push", "Pull"],
    5: ["Chest & Triceps", "Back & Biceps", "Legs", "Shoulders & Core", "Full Body"],
    6: ["Push", "Pull", "Legs", "Push", "Pull", "Legs"],
  };

  const normalizedFrequency = Math.min(6, Math.max(3, profile.weeklyFrequency || 4));
  const fallbackDays = dayNames.slice(0, normalizedFrequency);
  const selectedDays = (profile.selectedWorkoutDays && profile.selectedWorkoutDays.length > 0
    ? profile.selectedWorkoutDays
    : fallbackDays
  ).filter((day) => dayNames.includes(day));
  const trainingDaySet = new Set(selectedDays);
  const pattern = labelPatterns[normalizedFrequency] || labelPatterns[4];
  let trainingDayCounter = 0;
  const exercisesPerWorkout = Math.floor(profile.timeAvailability / 8); // ~8 min per exercise

  const days: WorkoutPlanDay[] = dayNames.map((day, i) => {
    const isRestDay = !trainingDaySet.has(day);

    if (isRestDay) {
      return { day, label: "Rest Day", isRestDay: true, exercises: [] };
    }

    const label = pattern[trainingDayCounter % pattern.length];
    trainingDayCounter += 1;

    const targetMuscles = getTargetMusclesForDay(i, profile);
    const selectedExercises = pickExercises(available, targetMuscles, Math.min(exercisesPerWorkout, 8), profile);

    const planned: PlannedExercise[] = selectedExercises.map((exercise) => {
      const { sets, reps, rest } = getSetsAndReps(profile, exercise);
      return { exercise, sets, reps, restSeconds: rest, completed: false };
    });

    // Add a cardio/hiit finisher for weight loss
    if (profile.fitnessGoal === "lose_weight" && planned.length > 0) {
      const cardioExercises = available.filter(
        (e) => (e.category === "cardio" || e.category === "hiit") && !planned.some((p) => p.exercise.id === e.id)
      );
      if (cardioExercises.length > 0) {
        const finisher = cardioExercises[i % cardioExercises.length];
        planned.push({
          exercise: finisher,
          sets: 1,
          reps: "10 min",
          restSeconds: 0,
          completed: false,
        });
      }
    }

    return { day, label, isRestDay: false, exercises: planned };
  });

  const totalDuration = days.reduce((sum, d) => {
    return sum + d.exercises.reduce((s, e) => s + e.exercise.duration * e.sets, 0);
  }, 0);

  return {
    weekNumber: 1,
    days,
    totalDuration,
    focus: profile.fitnessGoal.replace("_", " "),
  };
}
