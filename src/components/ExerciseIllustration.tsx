"use client";

import React from "react";

interface ExerciseIllustrationProps {
    exerciseId: string;
    exerciseName: string;
    category: string;
    size?: number;
    className?: string;
}

// Maps exercise patterns to SVG illustration functions
function getIllustration(name: string, category: string, size: number): React.ReactNode {
    const n = name.toLowerCase();
    const s = size;
    const strokeColor = "rgba(255,255,255,0.85)";
    const fillColor = "rgba(0,144,255,0.15)";
    const accentColor = "#0090ff";

    // CHEST exercises
    if (n.includes("bench press") || n.includes("chest press")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                {/* Person lying on bench pressing barbell */}
                <rect x="8" y="28" width="32" height="3" rx="1.5" fill="rgba(255,255,255,0.1)" />
                <circle cx="24" cy="22" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="26" x2="24" y2="28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="10" y1="18" x2="38" y2="18" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="18" y1="22" x2="10" y2="18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="30" y1="22" x2="38" y2="18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <rect x="7" y="16" width="4" height="4" rx="1" fill={accentColor} opacity="0.6" />
                <rect x="37" y="16" width="4" height="4" rx="1" fill={accentColor} opacity="0.6" />
            </svg>
        );
    }

    if (n.includes("push-up") || n.includes("push up") || n.includes("pushup")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="12" cy="20" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="15" y1="22" x2="30" y2="26" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="30" y1="26" x2="38" y2="34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="15" y1="24" x2="12" y2="32" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="12" y1="32" x2="12" y2="36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="12" cy="36" r="1" fill={accentColor} />
                <circle cx="38" cy="34" r="1" fill={accentColor} />
            </svg>
        );
    }

    if (n.includes("fly") || n.includes("flye")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="20" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="24" x2="24" y2="34" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M20 24 C10 18, 8 24, 10 28" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M28 24 C38 18, 40 24, 38 28" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <circle cx="10" cy="28" r="2" fill={accentColor} opacity="0.4" />
                <circle cx="38" cy="28" r="2" fill={accentColor} opacity="0.4" />
            </svg>
        );
    }

    if (n.includes("dip")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <rect x="10" y="16" width="3" height="24" rx="1.5" fill="rgba(255,255,255,0.1)" />
                <rect x="35" y="16" width="3" height="24" rx="1.5" fill="rgba(255,255,255,0.1)" />
                <circle cx="24" cy="16" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="20" x2="24" y2="32" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="22" x2="13" y2="20" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="22" x2="35" y2="20" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="32" x2="18" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="32" x2="30" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    // BACK exercises
    if (n.includes("deadlift")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="12" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M24 16 L24 28 Q24 32, 20 36" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <path d="M24 28 Q24 32, 28 36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <line x1="10" y1="30" x2="38" y2="30" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
                <line x1="20" y1="20" x2="14" y2="30" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="20" x2="34" y2="30" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <rect x="8" y="28" width="4" height="4" rx="1" fill={accentColor} opacity="0.5" />
                <rect x="36" y="28" width="4" height="4" rx="1" fill={accentColor} opacity="0.5" />
            </svg>
        );
    }

    if (n.includes("pull-up") || n.includes("pull up") || n.includes("pullup") || n.includes("chin-up")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <line x1="10" y1="8" x2="38" y2="8" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="24" cy="16" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="20" x2="24" y2="34" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="22" x2="18" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="22" x2="30" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="34" x2="18" y2="40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="34" x2="30" y2="40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("row")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="18" cy="14" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M18 17 L22 28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="22" y1="28" x2="18" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="28" x2="28" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="22" x2="34" y2="18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <rect x="32" y="16" width="6" height="4" rx="1" fill={accentColor} opacity="0.5" />
            </svg>
        );
    }

    if (n.includes("lat pulldown") || n.includes("pulldown")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <line x1="12" y1="6" x2="36" y2="6" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <circle cx="24" cy="18" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="22" x2="24" y2="36" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M20 22 L14 8" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M28 22 L34 8" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="14" y1="8" x2="14" y2="6" stroke={accentColor} strokeWidth="1.5" />
                <line x1="34" y1="8" x2="34" y2="6" stroke={accentColor} strokeWidth="1.5" />
            </svg>
        );
    }

    // SHOULDERS
    if (n.includes("overhead press") || n.includes("shoulder press") || n.includes("military")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="18" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="22" x2="24" y2="36" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="10" y1="10" x2="38" y2="10" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
                <line x1="20" y1="22" x2="12" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="22" x2="36" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <rect x="8" y="8" width="4" height="4" rx="1" fill={accentColor} opacity="0.5" />
                <rect x="36" y="8" width="4" height="4" rx="1" fill={accentColor} opacity="0.5" />
            </svg>
        );
    }

    if (n.includes("lateral raise") || n.includes("front raise")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="14" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="18" x2="24" y2="34" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="20" x2="8" y2="22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="20" x2="40" y2="22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="22" r="2.5" fill={accentColor} opacity="0.4" stroke={accentColor} strokeWidth="1" />
                <circle cx="40" cy="22" r="2.5" fill={accentColor} opacity="0.4" stroke={accentColor} strokeWidth="1" />
            </svg>
        );
    }

    // ARMS
    if (n.includes("curl")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="12" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="16" x2="24" y2="32" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="20" x2="16" y2="28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="28" x2="16" y2="22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="20" x2="32" y2="28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="32" y1="28" x2="32" y2="22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <rect x="14" y="20" width="4" height="4" rx="1" fill={accentColor} opacity="0.5" />
                <rect x="30" y="20" width="4" height="4" rx="1" fill={accentColor} opacity="0.5" />
            </svg>
        );
    }

    if (n.includes("tricep") || n.includes("skull") || n.includes("pushdown")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="12" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="16" x2="24" y2="32" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="20" x2="14" y2="16" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="14" y1="16" x2="14" y2="26" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="20" x2="34" y2="16" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="34" y1="16" x2="34" y2="26" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="14" cy="26" r="2" fill={accentColor} opacity="0.4" />
                <circle cx="34" cy="26" r="2" fill={accentColor} opacity="0.4" />
            </svg>
        );
    }

    // LEGS
    if (n.includes("squat")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="10" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="14" x2="24" y2="26" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M22 26 Q18 34, 16 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M26 26 Q30 34, 32 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <line x1="10" y1="8" x2="38" y2="8" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
                <line x1="20" y1="16" x2="16" y2="8" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="16" x2="32" y2="8" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <rect x="8" y="6" width="4" height="4" rx="1" fill={accentColor} opacity="0.5" />
                <rect x="36" y="6" width="4" height="4" rx="1" fill={accentColor} opacity="0.5" />
            </svg>
        );
    }

    if (n.includes("lunge")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="22" cy="10" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="22" y1="14" x2="22" y2="26" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M20 26 L14 36 L14 40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M24 26 L32 32 L36 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <line x1="18" y1="18" x2="14" y2="24" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="18" x2="30" y2="24" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("leg press")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <rect x="28" y="10" width="14" height="28" rx="2" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <circle cx="18" cy="20" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M18 24 L18 30" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M18 30 L26 24" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M26 24 L28 20" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <rect x="28" y="18" width="14" height="4" rx="1" fill={accentColor} opacity="0.3" />
            </svg>
        );
    }

    if (n.includes("leg extension") || n.includes("leg curl")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <rect x="10" y="18" width="16" height="6" rx="2" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <circle cx="20" cy="14" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="20" y1="18" x2="20" y2="24" stroke={strokeColor} strokeWidth="1.5" />
                <path d="M18 24 L14 34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M22 24 L28 34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="34" x2="34" y2="32" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("calf") || n.includes("raise")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="10" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="14" x2="24" y2="28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="22" y1="28" x2="20" y2="36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="28" x2="28" y2="36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="20" y1="36" x2="20" y2="34" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="28" y1="36" x2="28" y2="34" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="16" y1="40" x2="32" y2="40" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            </svg>
        );
    }

    if (n.includes("hip thrust")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <rect x="6" y="26" width="16" height="6" rx="2" fill="rgba(255,255,255,0.08)" />
                <circle cx="18" cy="22" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M18 26 L24 20 L32 24" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <line x1="32" y1="24" x2="34" y2="32" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="34" y1="32" x2="38" y2="36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <rect x="22" y="16" width="8" height="3" rx="1" fill={accentColor} opacity="0.4" />
            </svg>
        );
    }

    // CORE
    if (n.includes("plank")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="10" cy="24" r="3" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="13" y1="25" x2="36" y2="27" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
                <line x1="13" y1="27" x2="12" y2="34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="36" y1="27" x2="38" y2="34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="12" y1="34" x2="12" y2="36" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="38" y1="34" x2="38" y2="36" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("crunch") || n.includes("sit-up") || n.includes("situp")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="20" cy="18" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M20 22 L24 30" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M24 30 L36 34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M24 30 L20 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M20 38 L28 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="18" y1="20" x2="16" y2="16" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("mountain climber")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="12" cy="18" r="3" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="14" y1="20" x2="26" y2="26" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="14" y1="22" x2="12" y2="30" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="26" x2="36" y2="34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="24" x2="18" y2="30" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("russian twist")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="14" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M24 18 L24 30" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M22 30 L18 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M26 30 L30 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M20 22 L10 24" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M28 22 L38 20" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="10" cy="24" r="2" fill={accentColor} opacity="0.4" />
            </svg>
        );
    }

    // CARDIO
    if (n.includes("running") || n.includes("jog") || n.includes("sprint") || n.includes("high knee")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="8" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="12" x2="22" y2="24" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M22 24 L14 36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M22 24 L30 36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M14 36 L10 40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M30 36 L34 40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="20" y1="16" x2="14" y2="20" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="16" x2="34" y2="14" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                {/* Motion lines */}
                <line x1="38" y1="12" x2="42" y2="12" stroke={accentColor} strokeWidth="1" opacity="0.5" />
                <line x1="38" y1="16" x2="44" y2="16" stroke={accentColor} strokeWidth="1" opacity="0.3" />
                <line x1="38" y1="20" x2="42" y2="20" stroke={accentColor} strokeWidth="1" opacity="0.5" />
            </svg>
        );
    }

    if (n.includes("cycling") || n.includes("bike") || n.includes("spin")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="14" cy="32" r="6" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
                <circle cx="34" cy="32" r="6" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
                <circle cx="24" cy="16" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M24 20 L22 28 L14 32" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M22 28 L34 32" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="22" x2="28" y2="24" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="14" cy="32" r="1.5" fill={accentColor} opacity="0.5" />
                <circle cx="34" cy="32" r="1.5" fill={accentColor} opacity="0.5" />
            </svg>
        );
    }

    if (n.includes("rowing") || n.includes("rower")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="18" cy="16" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M18 20 L20 28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M20 28 L16 36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M16 22" x2="10" y2="24" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="22" x2="36" y2="18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="6" y1="38" x2="42" y2="38" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                <path d="M36 18 L40 16" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("jump rope") || n.includes("skipping")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="10" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="14" x2="24" y2="28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="22" y1="28" x2="18" y2="34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="28" x2="30" y2="34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M20 18 C8 24, 8 38, 24 40 C40 38, 40 24, 28 18" stroke={accentColor} strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
            </svg>
        );
    }

    if (n.includes("swimming") || n.includes("swim")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="14" cy="20" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M17 22 L34 24" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M34 24 L40 20" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M34 24 L38 30" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="15" y1="24" x2="10" y2="28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M6 34 Q12 30, 18 34 Q24 38, 30 34 Q36 30, 42 34" stroke={accentColor} strokeWidth="1.5" fill="none" />
            </svg>
        );
    }

    // HIIT
    if (n.includes("burpee")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="8" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="12" x2="24" y2="22" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="14" x2="14" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="14" x2="34" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="22" x2="16" y2="30" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="22" x2="32" y2="30" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                {/* Energy lines */}
                <line x1="24" y1="2" x2="24" y2="4" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="18" y1="4" x2="19" y2="6" stroke={accentColor} strokeWidth="1" strokeLinecap="round" />
                <line x1="30" y1="4" x2="29" y2="6" stroke={accentColor} strokeWidth="1" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("box jump")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <rect x="16" y="28" width="16" height="12" rx="2" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                <circle cx="24" cy="12" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="16" x2="24" y2="24" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="18" x2="14" y2="14" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="18" x2="34" y2="14" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M22 24 L18 28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M26 24 L30 28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="24" y1="6" x2="24" y2="8" stroke={accentColor} strokeWidth="1.5" />
            </svg>
        );
    }

    // YOGA
    if (n.includes("sun salutation") || n.includes("surya")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="10" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="14" x2="24" y2="30" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="16" x2="12" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="16" x2="36" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="30" x2="18" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="30" x2="30" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                {/* Sun */}
                <circle cx="40" cy="8" r="3" fill={accentColor} opacity="0.3" stroke={accentColor} strokeWidth="1" />
            </svg>
        );
    }

    if (n.includes("warrior") || n.includes("tree pose")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="8" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="12" x2="24" y2="28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="16" x2="10" y2="12" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="16" x2="38" y2="12" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="24" y1="28" x2="16" y2="40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="24" y1="28" x2="34" y2="40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("downward dog") || n.includes("dog")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="14" cy="16" r="3" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M16 18 L26 28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="26" y1="28" x2="38" y2="36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="14" y1="20" x2="10" y2="36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("cobra")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="18" cy="16" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M18 20 L18 24 Q20 34, 38 34" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <line x1="16" y1="22" x2="14" y2="28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="20" y1="22" x2="22" y2="28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("child") || n.includes("child's pose")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="14" cy="24" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M17 26 L28 28 Q34 28, 36 32" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <path d="M36 32 L38 36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="28" x2="14" y2="32" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    // STRETCHING
    if (n.includes("hamstring stretch") || n.includes("stretch")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="20" cy="12" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="20" y1="16" x2="20" y2="28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M18 28 L14 36" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M22 28 L34 28" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="18" y1="18" x2="30" y2="14" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="34" cy="28" r="1" fill={accentColor} opacity="0.5" />
            </svg>
        );
    }

    if (n.includes("cat") || n.includes("cow")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="14" cy="20" r="3" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M16 22 Q24 16, 34 22" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <line x1="14" y1="24" x2="14" y2="34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="34" y1="22" x2="34" y2="34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    // MOBILITY
    if (n.includes("hip circle") || n.includes("circle") || n.includes("mobility")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="12" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="16" x2="24" y2="28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="22" y1="28" x2="18" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="28" x2="30" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="24" cy="28" r="6" stroke={accentColor} strokeWidth="1" fill="none" strokeDasharray="3 2" />
                <path d="M30 28 L32 26" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("shoulder dislocate") || n.includes("wrist")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="12" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="16" x2="24" y2="32" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M20 18 C10 14, 8 26, 20 30" stroke={accentColor} strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
                <path d="M28 18 C38 14, 40 26, 28 30" stroke={accentColor} strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
            </svg>
        );
    }

    if (n.includes("thoracic") || n.includes("spine")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="10" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M24 14 Q22 22, 24 30 Q26 38, 24 42" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <circle cx="22" cy="22" r="2" fill={accentColor} opacity="0.3" />
                <circle cx="26" cy="30" r="2" fill={accentColor} opacity="0.3" />
                <path d="M20 18 L16 20" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M28 18 L32 20" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("deep squat hold") || n.includes("ankle")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="14" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="18" x2="24" y2="26" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M22 26 Q16 34, 16 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M26 26 Q32 34, 32 38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <line x1="20" y1="20" x2="14" y2="22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="20" x2="34" y2="22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("pigeon")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="18" cy="18" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <path d="M18 22 L18 28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M16 28 L10 34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M20 28 L36 30" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M36 30 L38 34" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="22" x2="12" y2="18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    if (n.includes("stair") || n.includes("stepper")) {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <rect x="20" y="32" width="14" height="4" rx="1" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <rect x="24" y="26" width="14" height="4" rx="1" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <rect x="28" y="20" width="14" height="4" rx="1" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <circle cx="18" cy="14" r="3.5" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="18" y1="18" x2="18" y2="26" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="16" y1="26" x2="22" y2="32" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="20" y1="26" x2="26" y2="26" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    // Default: generic fitness figure
    if (category === "cardio") {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="10" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="14" x2="24" y2="28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="22" y1="28" x2="16" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="28" x2="32" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="20" y1="18" x2="12" y2="22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="18" x2="36" y2="14" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="38" y1="16" x2="42" y2="16" stroke={accentColor} strokeWidth="1" opacity="0.4" />
                <line x1="38" y1="20" x2="44" y2="20" stroke={accentColor} strokeWidth="1" opacity="0.3" />
            </svg>
        );
    }

    if (category === "yoga" || category === "stretching") {
        return (
            <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="10" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
                <line x1="24" y1="14" x2="24" y2="30" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="18" x2="10" y2="14" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="28" y1="18" x2="38" y2="14" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="30" x2="16" y2="40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="30" x2="32" y2="40" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }

    // Default strength figure
    return (
        <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="10" r="4" fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />
            <line x1="24" y1="14" x2="24" y2="28" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
            <line x1="22" y1="28" x2="18" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="26" y1="28" x2="30" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="10" y1="18" x2="38" y2="18" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
            <line x1="20" y1="18" x2="14" y2="18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="28" y1="18" x2="34" y2="18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
            <rect x="8" y="16" width="4" height="4" rx="1" fill={accentColor} opacity="0.4" />
            <rect x="36" y="16" width="4" height="4" rx="1" fill={accentColor} opacity="0.4" />
        </svg>
    );
}

export default function ExerciseIllustration({ exerciseId, exerciseName, category, size = 40, className = "" }: ExerciseIllustrationProps) {
    return (
        <div
            className={`flex items-center justify-center rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] ${className}`}
            style={{ width: size + 16, height: size + 16 }}
        >
            {getIllustration(exerciseName, category, size)}
        </div>
    );
}
