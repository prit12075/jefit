"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface ExerciseAnimationProps {
    exerciseName: string;
    category: string;
    size?: number;
    isActive?: boolean;
    videoUrl?: string; // YouTube URL from exercise data
}

/**
 * Extract YouTube video ID from various URL formats
 */
function getYouTubeId(url: string): string | null {
    if (!url) return null;
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }
    return null;
}

/**
 * Get the YouTube thumbnail URL for a given video ID
 */
function getYouTubeThumbnail(videoId: string): string {
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export default function ExerciseAnimation({ exerciseName, category, size = 140, isActive = true, videoUrl }: ExerciseAnimationProps) {
    const videoId = videoUrl ? getYouTubeId(videoUrl) : null;
    const [showVideo, setShowVideo] = useState(false);

    // If we have a video URL and user is active, show the embedded video
    if (videoId && isActive && showVideo) {
        return (
            <div className="flex flex-col items-center gap-4">
                <div className="relative rounded-2xl overflow-hidden" style={{
                    width: Math.max(size + 80, 280),
                    height: Math.max(size + 40, 200),
                    border: "1px solid rgba(124,58,237,0.3)",
                    boxShadow: "0 0 30px rgba(124,58,237,0.15), 0 8px 32px rgba(0,0,0,0.3)",
                }}>
                    <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1`}
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                        style={{ border: "none" }}
                    />
                    {/* Close button */}
                    <button
                        onClick={() => setShowVideo(false)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center z-10"
                        style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                    {/* LIVE tag */}
                    <div className="absolute bottom-2 left-2 flex items-center gap-1.5 px-3 py-1 rounded-full z-10" style={{
                        background: "rgba(0,0,0,0.7)", border: "1px solid rgba(124,58,237,0.3)", backdropFilter: "blur(8px)"
                    }}>
                        <motion.div animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full" style={{ background: "#22C55E" }} />
                        <span className="text-[9px] font-bold text-green-400 uppercase tracking-wider">Demo</span>
                    </div>
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full"
                    style={{ background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.25)" }}
                >
                    <motion.div animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.2, repeat: Infinity }} className="w-2 h-2 rounded-full" style={{ background: "#A855F7" }} />
                    <span className="text-xs font-medium" style={{ color: "#C084FC" }}>Watch exercise form</span>
                </motion.div>
            </div>
        );
    }

    // Thumbnail view with play button (or static view if no video)
    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative">
                {/* Pulsing glow behind — only when active */}
                {isActive && (
                    <motion.div
                        animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.92, 1.08, 0.92] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-[-20px] rounded-full"
                        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.2) 0%, rgba(168,85,247,0.08) 50%, transparent 70%)" }}
                    />
                )}

                <motion.div
                    animate={isActive ? { y: [0, -4, 0], scale: [1, 1.02, 1] } : {}}
                    transition={isActive ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : undefined}
                    className="relative rounded-2xl overflow-hidden cursor-pointer"
                    style={{
                        width: size + 40,
                        height: size + 20,
                        background: "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(13,10,31,0.9))",
                        border: isActive ? "1px solid rgba(124,58,237,0.3)" : "1px solid rgba(255,255,255,0.06)",
                        boxShadow: isActive ? "0 0 30px rgba(124,58,237,0.12), 0 8px 32px rgba(0,0,0,0.3)" : "0 4px 16px rgba(0,0,0,0.3)",
                    }}
                    onClick={() => videoId && setShowVideo(true)}
                >
                    {/* YouTube thumbnail or fallback */}
                    {videoId ? (
                        <img
                            src={getYouTubeThumbnail(videoId)}
                            alt={exerciseName}
                            className="w-full h-full object-cover"
                            style={{ filter: "brightness(0.7)" }}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/40 to-black/60">
                            <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="rgba(168,85,247,0.4)" strokeWidth="1.5">
                                <path d="M17.5 4.5c1 0 2 1 2 2v11c0 1-1 2-2 2" /><path d="M6.5 4.5c-1 0-2 1-2 2v11c0 1 1 2 2 2" />
                                <path d="M20.5 7.5c.5 0 1 .5 1 1v7c0 .5-.5 1-1 1" /><path d="M3.5 7.5c-.5 0-1 .5-1 1v7c0 .5.5 1 1 1" />
                                <line x1="6.5" y1="12" x2="17.5" y2="12" />
                            </svg>
                        </div>
                    )}

                    {/* Play button overlay */}
                    {videoId && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-14 h-14 rounded-full flex items-center justify-center"
                                style={{
                                    background: "linear-gradient(135deg, rgba(124,58,237,0.9), rgba(168,85,247,0.9))",
                                    boxShadow: "0 0 20px rgba(124,58,237,0.5)",
                                    backdropFilter: "blur(4px)",
                                }}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                            </motion.div>
                        </div>
                    )}

                    {/* Active indicator */}
                    {isActive && (
                        <div className="absolute bottom-2 left-2 flex items-center gap-1.5 px-3 py-1 rounded-full" style={{
                            background: "rgba(8,5,26,0.85)", border: "1px solid rgba(124,58,237,0.3)", backdropFilter: "blur(8px)"
                        }}>
                            <motion.div animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full" style={{ background: "#22C55E" }} />
                            <span className="text-[9px] font-bold text-green-400 uppercase tracking-wider">
                                {videoId ? "Tap to play" : "Active"}
                            </span>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Label */}
            <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                    background: isActive ? "rgba(124,58,237,0.12)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${isActive ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.06)"}`,
                }}
            >
                <motion.div
                    animate={isActive ? { scale: [1, 1.4, 1] } : {}}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="w-2 h-2 rounded-full"
                    style={{ background: isActive ? "#A855F7" : "rgba(255,255,255,0.3)" }}
                />
                <span className="text-xs font-medium" style={{ color: isActive ? "#C084FC" : "rgba(255,255,255,0.4)" }}>
                    {videoId ? "Tap for video demo" : exerciseName}
                </span>
            </motion.div>
        </div>
    );
}
