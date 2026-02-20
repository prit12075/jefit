"use client";

import React from "react";

interface ExerciseIllustrationProps {
    exerciseId: string;
    exerciseName: string;
    category: string;
    size?: number;
    className?: string;
    videoUrl?: string;
}

/**
 * Extract YouTube video ID from URL
 */
function getYouTubeId(url: string): string | null {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
}

/**
 * Get a category-based icon SVG for when no videoUrl is available
 */
function getCategoryIcon(category: string): { icon: string; color: string } {
    switch (category) {
        case "strength": return { icon: "M6.5 12h11M4.5 8.5c-.6 0-1 .4-1 1v5c0 .6.4 1 1 1s1-.4 1-1v-5c0-.6-.4-1-1-1zM19.5 8.5c-.6 0-1 .4-1 1v5c0 .6.4 1 1 1s1-.4 1-1v-5c0-.6-.4-1-1-1zM7.5 5.5c-1 0-2 1-2 2v9c0 1 1 2 2 2M16.5 5.5c1 0 2 1 2 2v9c0 1-1 2-2 2", color: "#A855F7" };
        case "cardio": return { icon: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z", color: "#EF4444" };
        case "hiit": return { icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z", color: "#F59E0B" };
        case "yoga": return { icon: "M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10zM12 6v6l4 2", color: "#8B5CF6" };
        case "stretching": return { icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4v6l4 2", color: "#10B981" };
        case "mobility": return { icon: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z", color: "#06B6D4" };
        default: return { icon: "M6.5 12h11M4.5 8.5c-.6 0-1 .4-1 1v5c0 .6.4 1 1 1", color: "#A855F7" };
    }
}

export default function ExerciseIllustration({ exerciseName, category, size = 40, className = "", videoUrl }: ExerciseIllustrationProps) {
    const containerSize = size + 16;
    const videoId = videoUrl ? getYouTubeId(videoUrl) : null;
    const thumbUrl = videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : null;
    const catInfo = getCategoryIcon(category);

    return (
        <div
            className={`flex items-center justify-center rounded-2xl overflow-hidden flex-shrink-0 ${className}`}
            style={{
                width: containerSize,
                height: containerSize,
                background: thumbUrl ? "transparent" : `linear-gradient(135deg, ${catInfo.color}15, ${catInfo.color}08)`,
                border: thumbUrl ? "none" : `1px solid ${catInfo.color}20`,
            }}
        >
            {thumbUrl ? (
                <img
                    src={thumbUrl}
                    alt={exerciseName}
                    className="w-full h-full object-cover rounded-2xl"
                    loading="lazy"
                    style={{ imageRendering: "auto" }}
                />
            ) : (
                <svg
                    width={size * 0.6}
                    height={size * 0.6}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={catInfo.color}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d={catInfo.icon} />
                </svg>
            )}
        </div>
    );
}
