"use client";

import { motion } from "framer-motion";
import {
  Layers, GitBranch, Workflow, Database, Filter, Zap,
  Globe, Shield, Network, Puzzle, Gauge, BookmarkPlus,
  BookmarkCheck, Clock, ArrowLeft, Share2,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { getDifficultyColor, getCategoryColor, getCategoryLabel } from "@/data/topics";
import type { Topic } from "@/types";
import { cn } from "@/utils";

const iconMap: Record<string, React.ElementType> = {
  Layers, GitBranch, Workflow, Database, Filter, Zap,
  Globe, Shield, Network, Puzzle, Gauge,
};

interface TopicHeaderProps {
  topic: Topic;
  isBookmarked: boolean;
  onBookmark: () => void;
}

export function TopicHeader({ topic, isBookmarked, onBookmark }: TopicHeaderProps) {
  const Icon = iconMap[topic.icon] ?? Layers;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: topic.title,
        text: topic.subtitle,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${topic.glowColor.replace("0.4", "0.15")} 0%, transparent 60%)`,
        }}
      />

      <div className="relative px-4 md:px-8 pt-8 pb-10">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Dashboard
          </Link>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-start gap-6">
          {/* Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className={cn(
              "w-20 h-20 rounded-2xl flex items-center justify-center shrink-0",
              "bg-gradient-to-br",
              topic.color
            )}
            style={{ boxShadow: `0 8px 40px ${topic.glowColor}` }}
          >
            <Icon className="w-10 h-10 text-white" />
          </motion.div>

          {/* Title area */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex-1"
          >
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={cn(
                  "px-2.5 py-1 text-xs rounded-full border capitalize font-medium",
                  getDifficultyColor(topic.difficulty)
                )}
              >
                {topic.difficulty}
              </span>
              <span
                className={cn(
                  "px-2.5 py-1 text-xs rounded-full border font-medium",
                  getCategoryColor(topic.category)
                )}
              >
                {getCategoryLabel(topic.category)}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <Clock className="w-3.5 h-3.5" />
                {topic.estimatedReadTime} min read
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
              {topic.title}
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed mb-4">{topic.subtitle}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {topic.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs rounded-lg bg-white/5 border border-white/10 text-gray-400 font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex items-center gap-2"
          >
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
              title="Share"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={onBookmark}
              className={cn(
                "p-2.5 rounded-xl border transition-all",
                isBookmarked
                  ? "text-yellow-400 bg-yellow-400/10 border-yellow-400/30 hover:bg-yellow-400/20"
                  : "text-gray-400 bg-white/5 border-white/10 hover:text-yellow-400 hover:bg-yellow-400/10"
              )}
              title={isBookmarked ? "Remove bookmark" : "Bookmark"}
            >
              {isBookmarked ? <BookmarkCheck className="w-5 h-5" /> : <BookmarkPlus className="w-5 h-5" />}
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
