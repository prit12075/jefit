"use client";

import { ProgressEntry, UserProfile } from "@/types";
import { buildProjectionData } from "@/lib/progressPrediction";
import { useUnits } from "@/context/UnitsContext";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface ProgressProjectionChartProps {
  profile: UserProfile;
  progressHistory: ProgressEntry[];
  compact?: boolean;
}

export default function ProgressProjectionChart({
  profile,
  progressHistory,
  compact = false,
}: ProgressProjectionChartProps) {
  const { convertWeight, weightUnit } = useUnits();
  const rawData = buildProjectionData(profile, progressHistory, compact ? 7 : 12);
  const data = rawData.map((point) => ({
    ...point,
    expected: Math.round(convertWeight(point.expected) * 10) / 10,
    actual: typeof point.actual === "number" ? Math.round(convertWeight(point.actual) * 10) / 10 : null,
  }));

  return (
    <div className={compact ? "h-36" : "h-64"}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 6, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis
            dataKey="date"
            tick={{ fill: "rgba(255,255,255,0.3)", fontSize: compact ? 9 : 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={["auto", "auto"]}
            tick={{ fill: "rgba(255,255,255,0.3)", fontSize: compact ? 9 : 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(10,10,20,0.95)",
              backdropFilter: "blur(12px)",
            }}
            labelStyle={{ color: "rgba(255,255,255,0.6)", fontSize: 12 }}
            formatter={(value: number, name: string) => [`${value} ${weightUnit}`, name]}
          />
          <Line
            type="monotone"
            dataKey="expected"
            name="Expected"
            stroke="rgb(var(--brand-rgb))"
            strokeWidth={compact ? 2 : 3}
            dot={compact ? false : { r: 2, fill: "#0090ff" }}
            activeDot={{ r: compact ? 3 : 5, stroke: "#fff", strokeWidth: 1 }}
            isAnimationActive
            animationDuration={900}
          />
          <Line
            type="monotone"
            dataKey="actual"
            name="Actual"
            stroke="rgb(var(--brand-secondary-rgb))"
            strokeWidth={compact ? 2 : 3}
            dot={compact ? false : { r: 2, fill: "#a855f7" }}
            connectNulls
            isAnimationActive
            animationDuration={1050}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
