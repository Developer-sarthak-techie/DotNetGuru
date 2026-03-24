"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/utils";

interface ContentSectionProps {
  title: string;
  icon: React.ReactNode;
  iconColor?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  badge?: string;
}

export function ContentSection({
  title,
  icon,
  iconColor = "text-brand-400",
  children,
  defaultOpen = true,
  className,
  badge,
}: ContentSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden",
        className
      )}
    >
      {/* Section header */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center gap-3 px-6 py-5 hover:bg-white/5 transition-colors text-left"
      >
        <span className={cn("shrink-0", iconColor)}>{icon}</span>
        <span className="flex-1 font-semibold text-white text-lg">{title}</span>
        {badge && (
          <span className="px-2 py-0.5 text-xs rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30 font-medium">
            {badge}
          </span>
        )}
        <span className="text-gray-500 ml-2">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </span>
      </button>

      {/* Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 border-t border-white/10 pt-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
