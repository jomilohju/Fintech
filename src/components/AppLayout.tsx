import React from "react";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";
import { useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const hideHeader = location.pathname === "/transfer" || location.pathname === "/deposit" || location.pathname === "/notifications";
  const hideNav = location.pathname === "/transfer" || location.pathname === "/deposit";

  return (
    <div className="relative min-h-screen w-full font-sans text-slate-800 flex justify-center lg:items-center bg-slate-100 backdrop-blur-sm overflow-hidden selection:bg-[#5AA5AA]/40">
      {/* Mobile container constraint for desktop */}
      <div className="w-full sm:w-[420px] h-[100dvh] sm:h-[850px] sm:my-auto sm:rounded-[3rem] sm:border-[8px] sm:border-white sm:shadow-2xl relative flex flex-col overflow-hidden bg-gradient-to-b from-white from-[40%] to-emerald-100">
        
        {/* Immersive Atmospheric Background */}
        <div className="absolute inset-0 pointer-events-none -z-50 overflow-hidden">
          {/* Layered radial gradient orbs for light theme */}
          <div className="absolute top-[-10%] left-[-20%] w-[100%] h-[70%] rounded-full bg-[#5AA5AA]/30 blur-[100px] mix-blend-multiply opacity-50 animate-blob" />
          <div className="absolute bottom-[-10%] right-[-20%] w-[90%] h-[80%] rounded-full bg-[#5AA5AA]/20 blur-[120px] mix-blend-multiply opacity-40 animate-blob animation-delay-2000" />
          <div className="absolute top-[40%] right-[-30%] w-[80%] h-[60%] rounded-full bg-emerald-500/20 blur-[90px] mix-blend-multiply opacity-30 animate-blob animation-delay-4000" />

          
          {/* Noise overlay for texture */}
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
        </div>

        {!hideHeader && <Header />}
        <main className={cn("flex-1 overflow-y-auto overflow-x-hidden z-10 scrollbar-hide", hideNav ? "pb-4" : "pb-32", !hideHeader ? "pt-28" : "pt-4")}>
          <div className="px-5 min-h-full">
            {children}
          </div>
        </main>
        {!hideNav && <BottomNav />}
      </div>
    </div>
  );
}
