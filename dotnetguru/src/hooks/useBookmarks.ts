"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "dotnetguru_bookmarks";

export function useBookmarks() {
  const [bookmarkedTopics, setBookmarkedTopics] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setBookmarkedTopics(JSON.parse(stored));
      }
    } catch {
      // localStorage not available
    }
  }, []);

  const toggleBookmark = useCallback((topicId: string) => {
    setBookmarkedTopics((prev) => {
      const next = prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // localStorage not available
      }
      return next;
    });
  }, []);

  const isBookmarked = useCallback(
    (topicId: string) => bookmarkedTopics.includes(topicId),
    [bookmarkedTopics]
  );

  return { bookmarkedTopics, toggleBookmark, isBookmarked };
}
