export interface UserProfile {
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  height: number; // cm
  weight: number; // kg
  fitnessGoal: FitnessGoal;
  experienceLevel: ExperienceLevel;
  workoutPreference: WorkoutPreference;
  equipment: Equipment[];
  targetAreas: TargetArea[];
  timeAvailability: number; // minutes
  weeklyFrequency: number; // days
  selectedWorkoutDays?: string[]; // Monday..Sunday
  dietaryPreference: DietaryPreference;
  targetWeight?: number; // kg
  goalTimeline?: { start: string; end: string }; // ISO date strings
  goalType?: "lose_weight" | "gain_muscle" | "maintain";
}

export type FitnessGoal =
  | "lose_weight"
  | "build_muscle"
  | "maintain_fitness"
  | "increase_stamina"
  | "improve_flexibility";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type WorkoutPreference = "gym" | "home" | "both";

export type Equipment =
  | "dumbbells"
  | "barbell"
  | "machines"
  | "resistance_bands"
  | "no_equipment";

export type TargetArea =
  | "full_body"
  | "chest"
  | "back"
  | "legs"
  | "arms"
  | "core";

export type DietaryPreference = "veg" | "non_veg" | "vegan" | "none";

export type WorkoutCategory =
  | "strength"
  | "cardio"
  | "hiit"
  | "yoga"
  | "stretching"
  | "mobility";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type MuscleGroup =
  | "chest"
  | "back"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "legs"
  | "glutes"
  | "core"
  | "full_body"
  | "calves"
  | "forearms"
  | "hamstrings"
  | "quads";

export interface Exercise {
  id: string;
  name: string;
  category: WorkoutCategory;
  difficulty: Difficulty;
  targetMuscles: MuscleGroup[];
  duration: number; // minutes
  equipment: Equipment[];
  description: string;
  instructions: string[];
  formTips: string[];
  commonMistakes: string[];
  videoUrl: string;
  imageUrl: string;
  caloriesPerMinute: number;
}

export interface WorkoutPlanDay {
  day: string;
  label: string;
  isRestDay: boolean;
  exercises: PlannedExercise[];
}

export interface PlannedExercise {
  exercise: Exercise;
  sets: number;
  reps: string; // e.g. "8-12" or "30 sec"
  restSeconds: number;
  completed: boolean;
}

export interface WeeklyPlan {
  weekNumber: number;
  days: WorkoutPlanDay[];
  totalDuration: number;
  focus: string;
}

export interface ProgressEntry {
  date: string;
  weight?: number;
  workoutCompleted: boolean;
  caloriesBurned: number;
  workoutDuration: number;
  exercisesCompleted: number;
}

export interface UserStats {
  currentStreak: number;
  longestStreak: number;
  totalWorkouts: number;
  totalCaloriesBurned: number;
  totalMinutes: number;
  progressHistory: ProgressEntry[];
}
