"use client";

import { motion } from "framer-motion";
import { Moon, Sun, Menu, X, Bookmark, Code2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/hooks/useTheme";

interface HeaderProps {
  onMenuToggle?: () => void;
  isMobileMenuOpen?: boolean;
}

export function Header({ onMenuToggle, isMobileMenuOpen }: HeaderProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 w-full border-b border-white/10 backdrop-blur-xl bg-dark-900/80"
    >
      <div className="flex items-center justify-between px-4 md:px-6 h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow-blue group-hover:shadow-glow-blue transition-all duration-300">
            <Code2 className="w-5 h-5 text-white" />
            <div className="absolute inset-0 rounded-xl bg-brand-400/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="hidden sm:block">
            <p className="font-bold text-white leading-none tracking-tight">
              .NET<span className="text-brand-400">Guru</span>
            </p>
            <p className="text-xs text-gray-500 leading-none mt-0.5">Interview Prep Platform</p>
          </div>
        </Link>

        {/* Nav links - desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { label: "Dashboard", href: "/" },
            { label: "Topics", href: "/#topics" },
            { label: "Bookmarks", href: "/?filter=bookmarks" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Link
            href="/?filter=bookmarks"
            className="hidden sm:flex p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
            title="Bookmarks"
          >
            <Bookmark className="w-5 h-5" />
          </Link>

          <div className="hidden sm:block w-px h-6 bg-white/10 mx-1" />

          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex"
            onClick={() => {
              const el = document.getElementById("topics");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Start Learning
          </Button>

          {/* Mobile menu toggle */}
          <button
            onClick={onMenuToggle}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
