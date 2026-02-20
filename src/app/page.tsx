"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";

export default function HomePage() {
  const { isOnboarded } = useApp();
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/auth");
    } else if (isOnboarded) {
      router.replace("/dashboard");
    } else {
      router.replace("/onboarding");
    }
  }, [user, isLoading, isOnboarded, router]);

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="ambient-glow" />
      <div className="w-12 h-12 rounded-full bg-gradient-brand animate-pulse-slow" />
    </div>
  );
}
