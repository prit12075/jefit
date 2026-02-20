import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { UnitsProvider } from "@/context/UnitsContext";
import ClientNotifications from "@/components/ClientNotifications";
import SessionWrapper from "@/components/SessionWrapper";

export const metadata: Metadata = {
  title: "JEFIT - Your Personal Fitness Companion",
  description: "AI-powered personalized workout plans, 100+ guided exercises, and progress tracking",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-surface text-white antialiased">
        <SessionWrapper>
          <AuthProvider>
            <AppProvider>
              <ThemeProvider>
                <UnitsProvider>
                  <ClientNotifications />
                  {children}
                </UnitsProvider>
              </ThemeProvider>
            </AppProvider>
          </AuthProvider>
        </SessionWrapper>
      </body>
    </html>
  );
}
