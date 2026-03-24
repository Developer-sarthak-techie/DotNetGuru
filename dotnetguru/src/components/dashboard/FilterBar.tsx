"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, Bookmark } from "lucide-react";
import { cn } from "@/utils";
import type { Category, Difficulty } from "@/types";

const categories: Array<{ value: Category | "all"; label: string }> = [
  { value: "all", label: "All Topics" },
  { value: "fundamentals", label: "Fundamentals" },
  { value: "architecture", label: "Architecture" },
  { value: "data-access", label: "Data Access" },
  { value: "web-api", label: "Web API" },
  { value: "security", label: "Security" },
  { value: "performance", label: "Performance" },
  { value: "patterns", label: "Patterns" },
  { value: "async", label: "Async" },
];

const difficulties: Array<{ value: Difficulty | "all"; label: string; color: string }> = [
  { value: "all", label: "All Levels", color: "text-gray-400 border-gray-400/30" },
  { value: "beginner", label: "Beginner", color: "text-green-400 border-green-400/30" },
  { value: "intermediate", label: "Intermediate", color: "text-blue-400 border-blue-400/30" },
  { value: "advanced", label: "Advanced", color: "text-purple-400 border-purple-400/30" },
  { value: "expert", label: "Expert", color: "text-red-400 border-red-400/30" },
];

interface FilterBarProps {
  selectedCategory: Category | "all";
  onCategoryChange: (category: Category | "all") => void;
  selectedDifficulty: Difficulty | "all";
  onDifficultyChange: (difficulty: Difficulty | "all") => void;
  showBookmarksOnly: boolean;
  onBookmarksToggle: () => void;
  filteredCount: number;
  totalCount: number;
}

export function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  showBookmarksOnly,
  onBookmarksToggle,
  filteredCount,
  totalCount,
}: FilterBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="space-y-3"
    >
      {/* Categories */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-gray-500 mr-1">
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-xs font-medium">Filter:</span>
        </div>
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
              selectedCategory === cat.value
                ? "bg-brand-600/20 border-brand-500/50 text-brand-400"
                : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Difficulty + Bookmarks row */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-medium text-gray-500 mr-1">Level:</span>
        {difficulties.map((diff) => (
          <button
            key={diff.value}
            onClick={() => onDifficultyChange(diff.value)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
              selectedDifficulty === diff.value
                ? `bg-opacity-20 border-opacity-50 ${diff.color} bg-current/10`
                : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10",
              selectedDifficulty === diff.value && diff.value !== "all" && diff.color
            )}
          >
            {diff.label}
          </button>
        ))}

        <div className="w-px h-5 bg-white/10 mx-1" />

        <button
          onClick={onBookmarksToggle}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
            showBookmarksOnly
              ? "bg-yellow-500/20 border-yellow-500/40 text-yellow-400"
              : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
          )}
        >
          <Bookmark className="w-3 h-3" />
          Bookmarks
        </button>

        {/* Result count */}
        <span className="ml-auto text-xs text-gray-500">
          {filteredCount === totalCount
            ? `${totalCount} topics`
            : `${filteredCount} of ${totalCount} topics`}
        </span>
      </div>
    </motion.div>
  );
}
