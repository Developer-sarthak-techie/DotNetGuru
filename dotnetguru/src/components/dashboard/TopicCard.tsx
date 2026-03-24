"use client";

import { motion } from "framer-motion";
import {
  Layers, GitBranch, Workflow, Database, Filter, Zap,
  Globe, Shield, Network, Puzzle, Gauge, BookmarkPlus,
  BookmarkCheck, Clock, ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { getDifficultyColor, getCategoryColor, getCategoryLabel } from "@/data/topics";
import type { Topic } from "@/types";
import { cn } from "@/utils";

const iconMap: Record<string, React.ElementType> = {
  Layers, GitBranch, Workflow, Database, Filter, Zap,
  Globe, Shield, Network, Puzzle, Gauge,
};

interface TopicCardProps {
  topic: Topic;
  isBookmarked: boolean;
  onBookmark: (id: string) => void;
  index: number;
}

export function TopicCard({ topic, isBookmarked, onBookmark, index }: TopicCardProps) {
  const Icon = iconMap[topic.icon] ?? Layers;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
      className="group relative"
    >
      {/* Glow backdrop */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl -z-10"
        style={{ background: topic.glowColor }}
      />

      <Link href={`/topic/${topic.slug}`} className="block h-full">
        <div
          className={cn(
            "relative h-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden",
            "transition-all duration-300 group-hover:border-white/20",
            "group-hover:bg-white/[0.06] group-hover:-translate-y-1"
          )}
          style={{
            boxShadow: "0 0 0 0 transparent",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 40px ${topic.glowColor}`;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 0 0 transparent";
          }}
        >
          {/* Top gradient band */}
          <div className={cn("h-1 w-full bg-gradient-to-r", topic.color)} />

          <div className="p-5">
            {/* Header row */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                  "bg-gradient-to-br",
                  topic.color,
                  "opacity-90 group-hover:opacity-100 transition-opacity"
                )}
                style={{ boxShadow: `0 4px 20px ${topic.glowColor}` }}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  onBookmark(topic.id);
                }}
                className={cn(
                  "p-2 rounded-lg transition-all duration-200",
                  isBookmarked
                    ? "text-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/20"
                    : "text-gray-600 hover:text-gray-400 hover:bg-white/10 opacity-0 group-hover:opacity-100"
                )}
                title={isBookmarked ? "Remove bookmark" : "Bookmark topic"}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <BookmarkPlus className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Title + subtitle */}
            <h3 className="font-bold text-white text-lg leading-tight mb-1 group-hover:text-white transition-colors">
              {topic.title}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">
              {topic.subtitle}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {topic.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs rounded-md bg-white/5 border border-white/10 text-gray-400"
                >
                  {tag}
                </span>
              ))}
              {topic.tags.length > 3 && (
                <span className="px-2 py-0.5 text-xs rounded-md bg-white/5 border border-white/10 text-gray-500">
                  +{topic.tags.length - 3}
                </span>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "px-2 py-0.5 text-xs rounded-full border capitalize",
                    getDifficultyColor(topic.difficulty)
                  )}
                >
                  {topic.difficulty}
                </span>
                <span
                  className={cn(
                    "px-2 py-0.5 text-xs rounded-full border",
                    getCategoryColor(topic.category)
                  )}
                >
                  {getCategoryLabel(topic.category)}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>{topic.estimatedReadTime}m</span>
                <ArrowRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-brand-400 group-hover:translate-x-0.5 transition-all duration-200" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
