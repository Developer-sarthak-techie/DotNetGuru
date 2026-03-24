"use client";

import { motion, AnimatePresence } from "framer-motion";
import { TopicCard } from "./TopicCard";
import type { Topic } from "@/types";
import { SearchX } from "lucide-react";

interface TopicGridProps {
  topics: Topic[];
  bookmarkedIds: string[];
  onBookmark: (id: string) => void;
}

export function TopicGrid({ topics, bookmarkedIds, onBookmark }: TopicGridProps) {
  if (topics.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-24 text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
          <SearchX className="w-8 h-8 text-gray-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-400 mb-2">No topics found</h3>
        <p className="text-sm text-gray-600 max-w-xs">
          Try adjusting your search or filters to find what you&apos;re looking for.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <AnimatePresence mode="popLayout">
        {topics.map((topic, index) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            isBookmarked={bookmarkedIds.includes(topic.id)}
            onBookmark={onBookmark}
            index={index}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
