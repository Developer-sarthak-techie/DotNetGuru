"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search topics, tags, or concepts...",
  className,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className={cn("relative group", className)}
    >
      {/* Glow background on focus */}
      <div className="absolute inset-0 rounded-xl bg-brand-500/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm group-focus-within:border-brand-500/50 transition-all duration-300">
        <Search className="w-5 h-5 text-gray-500 group-focus-within:text-brand-400 transition-colors shrink-0" />

        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm outline-none"
        />

        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => {
              onChange("");
              inputRef.current?.focus();
            }}
            className="p-1 rounded-full text-gray-500 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-4 h-4" />
          </motion.button>
        )}

        {/* Keyboard shortcut hint */}
        {!value && (
          <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-md text-xs text-gray-600 bg-white/5 border border-white/10">
            <span>⌘</span>
            <span>K</span>
          </kbd>
        )}
      </div>
    </motion.div>
  );
}
