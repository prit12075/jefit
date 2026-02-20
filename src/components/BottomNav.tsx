"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "home" },
  { href: "/workouts", label: "Workouts", icon: "dumbbell" },
  { href: "/workout-session", label: "", icon: "plus", isCenter: true },
  { href: "/progress", label: "Insights", icon: "chart" },
  { href: "/profile", label: "Settings", icon: "settings" },
];

const icons: Record<string, (active: boolean) => React.ReactNode> = {
  home: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? "rgb(var(--brand-rgb))" : "none"} stroke={active ? "rgb(var(--brand-rgb))" : "rgba(255,255,255,0.35)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" stroke={active ? "#fff" : "rgba(255,255,255,0.35)"} fill="none" />
    </svg>
  ),
  dumbbell: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "rgb(var(--brand-rgb))" : "rgba(255,255,255,0.35)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 4.5c1 0 2 1 2 2v11c0 1-1 2-2 2" fill={active ? "rgba(var(--brand-rgb),0.2)" : "none"} />
      <path d="M6.5 4.5c-1 0-2 1-2 2v11c0 1 1 2 2 2" fill={active ? "rgba(var(--brand-rgb),0.2)" : "none"} />
      <path d="M20.5 7.5c.5 0 1 .5 1 1v7c0 .5-.5 1-1 1" />
      <path d="M3.5 7.5c-.5 0-1 .5-1 1v7c0 .5.5 1 1 1" />
      <line x1="6.5" y1="12" x2="17.5" y2="12" />
    </svg>
  ),
  plus: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  chart: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "rgb(var(--brand-rgb))" : "rgba(255,255,255,0.35)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="16" y="10" width="4" height="10" rx="1" fill={active ? "rgba(var(--brand-rgb),0.3)" : "none"} />
      <rect x="10" y="4" width="4" height="16" rx="1" fill={active ? "rgba(var(--brand-rgb),0.2)" : "none"} />
      <rect x="4" y="14" width="4" height="6" rx="1" fill={active ? "rgba(var(--brand-rgb),0.15)" : "none"} />
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  settings: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? "rgba(var(--brand-rgb),0.1)" : "none"} stroke={active ? "rgb(var(--brand-rgb))" : "rgba(255,255,255,0.35)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
};

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.04]" style={{
      background: "linear-gradient(180deg, rgba(8,5,26,0.85) 0%, rgba(8,5,26,0.98) 100%)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
    }}>
      <div className="mx-auto max-w-lg flex items-center justify-around px-1 py-2 safe-area-bottom">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

          // Center plus button
          if (item.isCenter) {
            return (
              <Link key={item.href} href={item.href} className="relative -mt-6">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                    boxShadow: "0 0 24px rgba(124,58,237,0.5), 0 4px 12px rgba(0,0,0,0.4)",
                  }}
                >
                  {icons[item.icon](false)}
                </motion.div>
              </Link>
            );
          }

          return (
            <Link key={item.href} href={item.href} className="relative flex flex-col items-center gap-1 px-3 py-1.5">
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #7C3AED, #A855F7)",
                    boxShadow: "0 0 12px rgba(124,58,237,0.4)",
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
              )}
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.1 }}
              >
                {icons[item.icon](isActive)}
              </motion.div>
              <span className={`text-[10px] font-medium transition-colors duration-300 ${isActive ? "text-purple-400" : "text-white/35"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
