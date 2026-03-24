"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layers,
  GitBranch,
  Workflow,
  Database,
  Filter,
  Zap,
  Globe,
  Shield,
  Network,
  Puzzle,
  Gauge,
  ChevronRight,
  X,
} from "lucide-react";
import { topics } from "@/data/topics";
import { cn } from "@/utils";

const iconMap: Record<string, React.ElementType> = {
  Layers,
  GitBranch,
  Workflow,
  Database,
  Filter,
  Zap,
  Globe,
  Shield,
  Network,
  Puzzle,
  Gauge,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const categoryGroups = topics.reduce(
    (acc, topic) => {
      if (!acc[topic.category]) acc[topic.category] = [];
      acc[topic.category].push(topic);
      return acc;
    },
    {} as Record<string, typeof topics>
  );

  const categoryLabels: Record<string, string> = {
    fundamentals: "Fundamentals",
    architecture: "Architecture",
    "data-access": "Data Access",
    "web-api": "Web API",
    security: "Security",
    performance: "Performance",
    patterns: "Design Patterns",
    async: "Async Programming",
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : "-100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-72 bg-dark-900 border-r border-white/10",
          "flex flex-col overflow-hidden md:hidden"
        )}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-white/10 shrink-0">
          <p className="font-bold text-white">
            .NET<span className="text-brand-400">Guru</span>
          </p>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Topics list */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {Object.entries(categoryGroups).map(([category, categoryTopics]) => (
            <div key={category}>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 mb-2">
                {categoryLabels[category] ?? category}
              </p>
              <ul className="space-y-1">
                {categoryTopics.map((topic) => {
                  const Icon = iconMap[topic.icon] ?? Layers;
                  const isActive = pathname === `/topic/${topic.slug}`;
                  return (
                    <li key={topic.id}>
                      <Link
                        href={`/topic/${topic.slug}`}
                        onClick={onClose}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 group",
                          isActive
                            ? "bg-brand-600/20 text-brand-400 border border-brand-500/30"
                            : "text-gray-400 hover:text-white hover:bg-white/5"
                        )}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="flex-1 truncate">{topic.title}</span>
                        <ChevronRight
                          className={cn(
                            "w-3 h-3 shrink-0 transition-transform",
                            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </motion.aside>
    </>
  );
}
