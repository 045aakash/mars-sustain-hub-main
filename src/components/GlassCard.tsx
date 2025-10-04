import { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  glow?: "cyan" | "mars" | "none";
}

export const GlassCard = ({ children, className, glow = "none", ...props }: GlassCardProps) => {
  return (
    <div
      className={cn(
        "glass-card p-6 transition-all duration-300 hover:bg-white/[0.05]",
        glow === "cyan" && "glow-cyan",
        glow === "mars" && "glow-mars",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
