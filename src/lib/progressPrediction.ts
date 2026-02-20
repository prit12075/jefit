import { ProgressEntry, UserProfile } from "@/types";

export interface ProjectionPoint {
  date: string;
  expected: number;
  actual: number | null;
}

const dayMs = 1000 * 60 * 60 * 24;
const isoDay = (d: Date) => d.toISOString().split("T")[0];

export function calculateEstimatedEndDate(
  currentWeight: number,
  targetWeight: number,
  goalType: "lose_weight" | "gain_muscle" | "maintain",
  weeklyFrequency: number,
  startDate = new Date()
): string {
  const freq = weeklyFrequency === 6 ? 6 : weeklyFrequency === 5 ? 5 : 3;

  if (goalType === "maintain") {
    const maintainDays = 42;
    return isoDay(new Date(startDate.getTime() + maintainDays * dayMs));
  }

  const delta = Math.abs(targetWeight - currentWeight);
  const loseRatePerWeek: Record<number, number> = { 3: 0.4, 5: 0.65, 6: 0.85 };
  const gainRatePerWeek: Record<number, number> = { 3: 0.25, 5: 0.4, 6: 0.55 };
  const weeklyRate = goalType === "lose_weight" ? loseRatePerWeek[freq] : gainRatePerWeek[freq];

  const weeks = Math.max(2, Math.ceil(delta / weeklyRate));
  return isoDay(new Date(startDate.getTime() + weeks * 7 * dayMs));
}

export function buildProjectionData(
  profile: UserProfile,
  progressHistory: ProgressEntry[],
  points = 10
): ProjectionPoint[] {
  const startDate = new Date(profile.goalTimeline?.start || isoDay(new Date()));
  const endDate = new Date(profile.goalTimeline?.end || calculateEstimatedEndDate(
    profile.weight,
    profile.targetWeight || profile.weight,
    profile.goalType || "maintain",
    profile.weeklyFrequency || 3,
    startDate
  ));
  const startWeight = profile.weight;
  const targetWeight = profile.targetWeight || profile.weight;
  const freq = profile.weeklyFrequency === 6 ? 6 : profile.weeklyFrequency === 5 ? 5 : 3;
  const easeFactor = freq === 3 ? 0.8 : freq === 5 ? 1.05 : 1.25;

  const historyWithWeight = progressHistory
    .filter((entry) => typeof entry.weight === "number")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const data: ProjectionPoint[] = [];
  for (let i = 0; i <= points; i += 1) {
    const t = i / points;
    const eased = 1 - Math.pow(1 - t, easeFactor);
    const expected = Math.round((startWeight + (targetWeight - startWeight) * eased) * 10) / 10;
    const pointTime = startDate.getTime() + (endDate.getTime() - startDate.getTime()) * t;
    const pointDate = new Date(pointTime);

    const latestActual = [...historyWithWeight]
      .reverse()
      .find((entry) => new Date(entry.date).getTime() <= pointTime);

    data.push({
      date: pointDate.toLocaleDateString("en", { month: "short", day: "numeric" }),
      expected,
      actual: latestActual?.weight ?? null,
    });
  }

  return data;
}
