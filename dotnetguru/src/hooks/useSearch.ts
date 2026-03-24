"use client";

import { useState, useMemo, useCallback } from "react";
import { topics } from "@/data/topics";
import type { Topic, Category, Difficulty } from "@/types";

export function useSearch() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | "all">("all");
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const filteredTopics = useMemo((): Topic[] => {
    return topics.filter((topic) => {
      const matchesQuery =
        !query ||
        topic.title.toLowerCase().includes(query.toLowerCase()) ||
        topic.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        topic.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));

      const matchesCategory =
        selectedCategory === "all" || topic.category === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === "all" || topic.difficulty === selectedDifficulty;
      const matchesBookmarks = !showBookmarksOnly || bookmarkedIds.includes(topic.id);

      return matchesQuery && matchesCategory && matchesDifficulty && matchesBookmarks;
    });
  }, [query, selectedCategory, selectedDifficulty, showBookmarksOnly, bookmarkedIds]);

  const clearFilters = useCallback(() => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedDifficulty("all");
    setShowBookmarksOnly(false);
  }, []);

  return {
    query,
    setQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDifficulty,
    setSelectedDifficulty,
    showBookmarksOnly,
    setShowBookmarksOnly,
    bookmarkedIds,
    setBookmarkedIds,
    filteredTopics,
    clearFilters,
    totalCount: topics.length,
    filteredCount: filteredTopics.length,
  };
}
