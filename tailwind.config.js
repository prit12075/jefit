/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#e0efff",
          200: "#b9dfff",
          300: "#7cc4ff",
          400: "#36a9ff",
          500: "#0090ff",
          600: "#0070e0",
          700: "#0058b5",
          800: "#004b95",
          900: "#003f7a",
          950: "#002851",
        },
        accent: {
          lime: "#c8ff00",
          coral: "#ff6b6b",
          purple: "#a855f7",
          cyan: "#06b6d4",
          orange: "#f97316",
        },
        surface: {
          DEFAULT: "#0a0a0f",
          50: "#f8fafc",
          100: "#1a1a2e",
          200: "#16162a",
          300: "#121226",
          400: "#0e0e20",
          500: "#0a0a1a",
          600: "#080816",
          700: "#060612",
          800: "#04040e",
          900: "#02020a",
        },
        glass: {
          light: "rgba(255, 255, 255, 0.06)",
          medium: "rgba(255, 255, 255, 0.10)",
          heavy: "rgba(255, 255, 255, 0.15)",
          border: "rgba(255, 255, 255, 0.08)",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-brand": "linear-gradient(135deg, #0090ff 0%, #a855f7 100%)",
        "gradient-fire": "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
        "gradient-lime": "linear-gradient(135deg, #c8ff00 0%, #06b6d4 100%)",
        "gradient-card": "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        "gradient-glow": "radial-gradient(ellipse at center, rgba(0,144,255,0.15) 0%, transparent 70%)",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 20px rgba(0, 144, 255, 0.3)",
        "glow-lg": "0 0 40px rgba(0, 144, 255, 0.4)",
        "glow-purple": "0 0 20px rgba(168, 85, 247, 0.3)",
        card: "0 4px 30px rgba(0, 0, 0, 0.3)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.5)",
      },
      animation: {
        "pulse-slow": "pulse 3s ease-in-out infinite",
        shimmer: "shimmer 2s ease-in-out infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
