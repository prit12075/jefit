"use client";

import type { LucideIcon } from "lucide-react";

const toneStyles = {
  brand: {
    background: "linear-gradient(135deg, rgba(0,144,255,0.25), rgba(168,85,247,0.35))",
    border: "1px solid rgba(255,255,255,0.08)",
    shadow: "0 8px 24px rgba(0,144,255,0.25)",
    color: "#ffffff",
  },
  fire: {
    background: "linear-gradient(135deg, rgba(249,115,22,0.35), rgba(236,72,153,0.35))",
    border: "1px solid rgba(255,255,255,0.08)",
    shadow: "0 8px 24px rgba(249,115,22,0.2)",
    color: "#fff6ef",
  },
  calm: {
    background: "linear-gradient(135deg, rgba(14,165,233,0.25), rgba(16,185,129,0.25))",
    border: "1px solid rgba(255,255,255,0.08)",
    shadow: "0 8px 24px rgba(6,182,212,0.25)",
    color: "#e8f8ff",
  },
  neon: {
    background: "linear-gradient(135deg, rgba(200,255,0,0.3), rgba(6,182,212,0.3))",
    border: "1px solid rgba(255,255,255,0.08)",
    shadow: "0 8px 24px rgba(200,255,0,0.25)",
    color: "#101b00",
  },
  neutral: {
    background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
    border: "1px solid rgba(255,255,255,0.06)",
    shadow: "0 8px 24px rgba(0,0,0,0.3)",
    color: "#f8f8ff",
  },
} as const;

export type IconTone = keyof typeof toneStyles;

interface IconBadgeProps {
  icon: LucideIcon;
  tone?: IconTone;
  size?: number;
  className?: string;
  subtle?: boolean;
}

export default function IconBadge({ icon: Icon, tone = "brand", size = 18, className = "", subtle = false }: IconBadgeProps) {
  const styles = toneStyles[tone];
  const dimension = size + 16;
  const classes = [
    "inline-flex items-center justify-center rounded-2xl",
    subtle ? "opacity-80" : "opacity-100",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={classes.trim()}
      style={{
        width: dimension,
        height: dimension,
        background: styles.background,
        border: styles.border,
        boxShadow: subtle ? "none" : styles.shadow,
      }}
    >
      <Icon size={size} strokeWidth={1.6} color={styles.color} />
    </span>
  );
}
