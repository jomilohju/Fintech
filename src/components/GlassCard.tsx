import * as React from "react";
import { cn } from "../lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  key?: React.Key | null;
}

export function GlassCard({ className, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "bg-white/40 backdrop-blur-[40px] backdrop-saturate-200 border border-white/60 shadow-[0_16px_40px_rgba(90,165,170,0.15)] relative overflow-hidden rounded-[28px]",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/70 before:via-white/20 before:to-transparent before:-z-10",
        className
      )}
      {...props}
    >
      {/* Subtle top inner highlight */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/90 to-transparent pointer-events-none" />
      {/* Subtle left inner highlight */}
      <div className="absolute left-0 inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-white/60 to-transparent pointer-events-none" />
      
      {children}
    </div>
  );
}
