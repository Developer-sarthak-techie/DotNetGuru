"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils";
import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  onClick?: () => void;
  delay?: number;
  hover?: boolean;
}

export function GlowCard({
  children,
  className,
  glowColor = "rgba(25, 147, 255, 0.3)",
  onClick,
  delay = 0,
  hover = true,
}: GlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      onClick={onClick}
      className={cn(
        "relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden",
        "transition-all duration-300",
        onClick && "cursor-pointer",
        hover && "hover:border-white/20",
        className
      )}
      style={
        hover
          ? {
              boxShadow: `0 0 0 0 ${glowColor}`,
            }
          : undefined
      }
      onMouseEnter={(e) => {
        if (!hover) return;
        e.currentTarget.style.boxShadow = `0 8px 40px ${glowColor}, 0 0 0 1px ${glowColor}`;
      }}
      onMouseLeave={(e) => {
        if (!hover) return;
        e.currentTarget.style.boxShadow = `0 0 0 0 ${glowColor}`;
      }}
    >
      {/* Subtle inner glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${glowColor.replace("0.3", "0.08")} 0%, transparent 60%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
