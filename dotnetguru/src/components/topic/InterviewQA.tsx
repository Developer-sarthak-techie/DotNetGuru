"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Eye, EyeOff, MessageSquare } from "lucide-react";
import type { InterviewQuestion } from "@/types";
import { getDifficultyColor } from "@/data/topics";
import { cn } from "@/utils";

interface InterviewQAProps {
  questions: InterviewQuestion[];
  interviewMode: boolean;
}

export function InterviewQA({ questions, interviewMode }: InterviewQAProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(interviewMode ? null : 0);
  const [revealedAnswers, setRevealedAnswers] = useState<Set<number>>(new Set());

  const toggleReveal = (index: number) => {
    setRevealedAnswers((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="space-y-3">
      {questions.map((q, index) => {
        const isOpen = openIndex === index;
        const isRevealed = !interviewMode || revealedAnswers.has(index);

        return (
          <div
            key={index}
            className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden"
          >
            {/* Question */}
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-start gap-4 px-5 py-4 hover:bg-white/5 transition-colors text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center shrink-0 mt-0.5">
                <MessageSquare className="w-4 h-4 text-brand-400" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium leading-relaxed">{q.question}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs rounded-full border capitalize",
                      getDifficultyColor(q.level)
                    )}
                  >
                    {q.level}
                  </span>
                  {q.tags?.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs rounded-md bg-white/5 border border-white/10 text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-gray-500 shrink-0 mt-1 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              />
            </button>

            {/* Answer */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="px-5 pb-4 border-t border-white/10 pt-4">
                    {interviewMode && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleReveal(index);
                        }}
                        className={cn(
                          "flex items-center gap-2 text-sm mb-3 px-3 py-1.5 rounded-lg transition-all",
                          isRevealed
                            ? "text-yellow-400 bg-yellow-400/10 border border-yellow-400/20"
                            : "text-gray-400 bg-white/5 border border-white/10 hover:bg-white/10"
                        )}
                      >
                        {isRevealed ? (
                          <>
                            <EyeOff className="w-4 h-4" /> Hide Answer
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4" /> Reveal Answer
                          </>
                        )}
                      </button>
                    )}

                    <AnimatePresence>
                      {isRevealed ? (
                        <motion.p
                          initial={{ opacity: 0, filter: "blur(4px)" }}
                          animate={{ opacity: 1, filter: "blur(0px)" }}
                          exit={{ opacity: 0, filter: "blur(4px)" }}
                          transition={{ duration: 0.3 }}
                          className="text-gray-300 text-sm leading-relaxed"
                        >
                          {q.answer}
                        </motion.p>
                      ) : (
                        <div className="h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                          <p className="text-xs text-gray-600">Answer hidden — click reveal to show</p>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
