"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type ThemeName = "dark" | "midnight" | "amoled";
type AccentColor = "blue" | "purple" | "lime" | "coral";

interface ThemeContextType {
    theme: ThemeName;
    accentColor: AccentColor;
    setTheme: (t: ThemeName) => void;
    setAccentColor: (c: AccentColor) => void;
}

const themes: Record<ThemeName, { bg: string; surface: string; card: string }> = {
    dark: { bg: "#06060b", surface: "#0a0a14", card: "rgba(255,255,255,0.03)" },
    midnight: { bg: "#060a18", surface: "#0a1028", card: "rgba(100,140,255,0.04)" },
    amoled: { bg: "#000000", surface: "#050505", card: "rgba(255,255,255,0.02)" },
};

const accents: Record<AccentColor, { primary: string; rgb: string }> = {
    blue: { primary: "#0090ff", rgb: "0,144,255" },
    purple: { primary: "#a855f7", rgb: "168,85,247" },
    lime: { primary: "#c8ff00", rgb: "200,255,0" },
    coral: { primary: "#ff6b6b", rgb: "255,107,107" },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<ThemeName>("dark");
    const [accentColor, setAccentState] = useState<AccentColor>("blue");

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

        // Update body background
        document.body.style.background = t.bg;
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
