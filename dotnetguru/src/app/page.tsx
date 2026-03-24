"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Code2, Sparkles, BookOpen, Trophy, Brain,
  TrendingUp, ChevronRight, Layers, Zap, Shield,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { Footer } from "@/components/layout/Footer";
import { SearchBar } from "@/components/dashboard/SearchBar";
import { FilterBar } from "@/components/dashboard/FilterBar";
import { TopicGrid } from "@/components/dashboard/TopicGrid";
import { useSearch } from "@/hooks/useSearch";
import { useBookmarks } from "@/hooks/useBookmarks";
import { cn } from "@/utils";

const stats = [
  { icon: BookOpen, label: "Topics Covered", value: "10+", color: "text-blue-400" },
  { icon: Brain, label: "Interview Questions", value: "30+", color: "text-purple-400" },
  { icon: Code2, label: "Code Examples", value: "25+", color: "text-green-400" },
  { icon: Trophy, label: "Senior Insights", value: "50+", color: "text-yellow-400" },
];

const featureHighlights = [
  {
    icon: Layers,
    title: "Deep Explanations",
    description: "Not just what — but why. Every concept explained at senior level.",
    color: "from-blue-500/20 to-transparent",
    border: "border-blue-500/20",
    iconColor: "text-blue-400 bg-blue-500/10",
  },
  {
    icon: Code2,
    title: "Real Code Examples",
    description: "Production-ready C# patterns with syntax highlighting.",
    color: "from-purple-500/20 to-transparent",
    border: "border-purple-500/20",
    iconColor: "text-purple-400 bg-purple-500/10",
  },
  {
    icon: Zap,
    title: "Interview Mode",
    description: "Practice without seeing answers. Reveal when ready.",
    color: "from-yellow-500/20 to-transparent",
    border: "border-yellow-500/20",
    iconColor: "text-yellow-400 bg-yellow-500/10",
  },
  {
    icon: Shield,
    title: "Pro Tips",
    description: "Senior-level insights you won't find in documentation.",
    color: "from-green-500/20 to-transparent",
    border: "border-green-500/20",
    iconColor: "text-green-400 bg-green-500/10",
  },
];

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);
  const heroY = useTransform(scrollY, [0, 300], [0, -60]);

  const {
    query, setQuery,
    selectedCategory, setSelectedCategory,
    selectedDifficulty, setSelectedDifficulty,
    showBookmarksOnly, setShowBookmarksOnly,
    filteredTopics,
    totalCount,
    filteredCount,
    setBookmarkedIds,
  } = useSearch();

  const { bookmarkedTopics, toggleBookmark, isBookmarked } = useBookmarks();

  useEffect(() => {
    setBookmarkedIds(bookmarkedTopics);
  }, [bookmarkedTopics, setBookmarkedIds]);

  // Deep link: /?filter=bookmarks (header "Bookmarks" link)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("filter") === "bookmarks") {
      setShowBookmarksOnly(true);
    }
  }, [setShowBookmarksOnly]);

  // Keyboard shortcut: Cmd+K to focus search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('input[type="text"]')?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-white">
      {/* Grid background */}
      <div className="fixed inset-0 bg-grid opacity-50 pointer-events-none" />

      {/* Radial glow at top */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-600/10 blur-[120px] rounded-full pointer-events-none" />

      <Header
        onMenuToggle={() => setIsMobileMenuOpen((p) => !p)}
        isMobileMenuOpen={isMobileMenuOpen}
      />
      <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="relative">
        {/* ─── HERO SECTION ─── */}
        <motion.section
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative px-4 md:px-8 pt-16 pb-12 text-center max-w-5xl mx-auto"
        >
          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            Senior-Level .NET Interview Preparation
            <ChevronRight className="w-4 h-4" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6"
          >
            <span className="text-gradient">Master .NET</span>
            <br />
            <span className="text-gradient-blue">Like a Senior Engineer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Deep-dive into .NET concepts with production-grade explanations, real-world
            scenarios, and interview-ready answers. Not your average documentation.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-12"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm"
                >
                  <Icon className={cn("w-6 h-6", stat.color)} />
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                  <span className="text-xs text-gray-500 text-center leading-tight">{stat.label}</span>
                </div>
              );
            })}
          </motion.div>

          {/* Feature highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto"
          >
            {featureHighlights.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={cn(
                    "p-4 rounded-xl border bg-gradient-to-b text-left",
                    feature.color,
                    feature.border
                  )}
                >
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mb-3", feature.iconColor)}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="font-semibold text-white text-sm mb-1">{feature.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </motion.div>
        </motion.section>

        {/* ─── TOPICS SECTION ─── */}
        <section id="topics" className="px-4 md:px-8 pb-20 max-w-7xl mx-auto">
          <div className="flex gap-8 items-start">
            <DesktopNav />

            <div className="flex-1 min-w-0">
              {/* Section header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center justify-between mb-8"
              >
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    Topic Dashboard
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Click any topic to dive deep into concepts, code, and interview Q&A
                  </p>
                </div>
                <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
                  <TrendingUp className="w-4 h-4 text-brand-400" />
                  <span>{totalCount} topics available</span>
                </div>
              </motion.div>

              {/* Search */}
              <SearchBar
                value={query}
                onChange={setQuery}
                className="max-w-2xl mb-4"
              />

              {/* Filters */}
              <FilterBar
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                showBookmarksOnly={showBookmarksOnly}
                onBookmarksToggle={() => setShowBookmarksOnly((p) => !p)}
                filteredCount={filteredCount}
                totalCount={totalCount}
              />

              {/* Divider */}
              <div className="h-px bg-white/10 my-6" />

              {/* Topic grid */}
              <TopicGrid
                topics={filteredTopics}
                bookmarkedIds={bookmarkedTopics}
                onBookmark={toggleBookmark}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
