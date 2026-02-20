"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type ThemeName = "dark" | "midnight" | "amoled" | "light";
type AccentColor = "blue" | "purple" | "lime" | "coral";

interface ThemeContextType {
    theme: ThemeName;
    accentColor: AccentColor;
    setTheme: (t: ThemeName) => void;
    setAccentColor: (c: AccentColor) => void;
}

const themes: Record<ThemeName, { bg: string; surface: string; card: string; glowA: string; glowB: string; text: string; textSecondary: string }> = {
    light: {
        bg: "#F8F7FC",
        surface: "#FFFFFF",
        card: "rgba(124,58,237,0.06)",
        glowA: "rgba(124,58,237,0.08)",
        glowB: "rgba(168,85,247,0.05)",
        text: "#1A1A2E",
        textSecondary: "rgba(26,26,46,0.55)",
    },
    dark: {
        bg: "#08051a",
        surface: "#0d0a1f",
        card: "rgba(124,58,237,0.04)",
        glowA: "rgba(124,58,237,0.14)",
        glowB: "rgba(168,85,247,0.10)",
        text: "#FFFFFF",
        textSecondary: "rgba(255,255,255,0.4)",
    },
    midnight: {
        bg: "#050818",
        surface: "#0b1228",
        card: "rgba(100,80,255,0.04)",
        glowA: "rgba(124,58,237,0.18)",
        glowB: "rgba(99,102,241,0.16)",
        text: "#FFFFFF",
        textSecondary: "rgba(255,255,255,0.4)",
    },
    amoled: {
        bg: "#000000",
        surface: "#050505",
        card: "rgba(255,255,255,0.02)",
        glowA: "rgba(32,32,32,0.18)",
        glowB: "rgba(64,64,64,0.12)",
        text: "#FFFFFF",
        textSecondary: "rgba(255,255,255,0.4)",
    },
};

const accents: Record<AccentColor, { primary: string; rgb: string; secondaryRgb: string }> = {
    blue: { primary: "#0090ff", rgb: "0,144,255", secondaryRgb: "168,85,247" },
    purple: { primary: "#a855f7", rgb: "168,85,247", secondaryRgb: "236,72,153" },
    lime: { primary: "#c8ff00", rgb: "200,255,0", secondaryRgb: "6,182,212" },
    coral: { primary: "#ff6b6b", rgb: "255,107,107", secondaryRgb: "249,115,22" },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<ThemeName>("dark");
    const [accentColor, setAccentState] = useState<AccentColor>("purple");

    useEffect(() => {
        const saved = localStorage.getItem("jefit_appearance");
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (parsed.theme) setThemeState(parsed.theme);
                if (parsed.accent) setAccentState(parsed.accent);
            } catch { }
        }
    }, []);

    // Apply theme to CSS variables whenever theme or accent changes
    useEffect(() => {
        const root = document.documentElement;
        const t = themes[theme];
        const a = accents[accentColor];

        root.style.setProperty("--background", t.bg);
        root.style.setProperty("--surface", t.surface);
        root.style.setProperty("--card-bg", t.card);
        root.style.setProperty("--brand", a.primary);
        root.style.setProperty("--brand-rgb", a.rgb);
        root.style.setProperty("--brand-secondary-rgb", a.secondaryRgb);
        root.style.setProperty("--bg-glow-a", t.glowA);
        root.style.setProperty("--bg-glow-b", t.glowB);
        root.style.setProperty("--text-primary", t.text);
        root.style.setProperty("--text-secondary", t.textSecondary);

        root.setAttribute("data-theme", theme);
        document.body.style.backgroundColor = t.bg;
        document.body.style.color = t.text;
    }, [theme, accentColor]);

    const setTheme = (t: ThemeName) => {
        setThemeState(t);
        const saved = JSON.parse(localStorage.getItem("jefit_appearance") || "{}");
        localStorage.setItem("jefit_appearance", JSON.stringify({ ...saved, theme: t }));
    };

    const setAccentColor = (c: AccentColor) => {
        setAccentState(c);
        const saved = JSON.parse(localStorage.getItem("jefit_appearance") || "{}");
        localStorage.setItem("jefit_appearance", JSON.stringify({ ...saved, accent: c }));
    };

    return (
        <ThemeContext.Provider value={{ theme, accentColor, setTheme, setAccentColor }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
    return ctx;
}
