"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { notFound, useParams } from "next/navigation";
import {
  BookOpen, Brain, Code2, AlertTriangle,
  MessageSquare, Lightbulb, Link2, ToggleLeft, ToggleRight,
  BookMarked,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";
import { TopicHeader } from "@/components/topic/TopicHeader";
import { ContentSection } from "@/components/topic/ContentSection";
import { InterviewQA } from "@/components/topic/InterviewQA";
import { ProTips } from "@/components/topic/ProTips";
import { CommonMistakes } from "@/components/topic/CommonMistakes";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { topics } from "@/data/topics";
import { useBookmarks } from "@/hooks/useBookmarks";
import { cn } from "@/utils";
import Link from "next/link";

export default function TopicPage() {
  const params = useParams();
  const slugParam = params?.slug;
  const slug =
    typeof slugParam === "string"
      ? slugParam
      : Array.isArray(slugParam)
        ? slugParam[0] ?? ""
        : "";

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [interviewMode, setInterviewMode] = useState(false);
  const [quickRevision, setQuickRevision] = useState(false);
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const topic = topics.find((t) => t.slug === slug);

  if (slug && !topic) {
    notFound();
  }

  if (!topic) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const relatedTopics = topics.filter(
    (t) => topic.relatedTopics.includes(t.slug) && t.slug !== topic.slug
  );

  return (
    <div className="min-h-screen bg-dark-950 text-white">
      {/* Background */}
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      <div
        className="fixed top-0 right-0 w-[600px] h-[600px] blur-[150px] rounded-full pointer-events-none opacity-20"
        style={{ background: topic.glowColor }}
      />

      <Header
        onMenuToggle={() => setIsMobileMenuOpen((p) => !p)}
        isMobileMenuOpen={isMobileMenuOpen}
      />
      <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="relative max-w-4xl mx-auto">
        {/* Topic header */}
        <TopicHeader
          topic={topic}
          isBookmarked={isBookmarked(topic.id)}
          onBookmark={() => toggleBookmark(topic.id)}
        />

        {/* Interview mode + Quick revision */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-4 md:mx-8 mb-6 flex flex-col sm:flex-row gap-3"
        >
          <div className="flex-1 flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center",
                  interviewMode ? "bg-brand-500/20" : "bg-white/5"
                )}
              >
                <Brain className={cn("w-4 h-4", interviewMode ? "text-brand-400" : "text-gray-500")} />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Interview Mode</p>
                <p className="text-xs text-gray-500">Hide answers — practice your recall</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setInterviewMode((p) => !p)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-300 shrink-0",
                interviewMode
                  ? "bg-brand-500/20 border-brand-500/40 text-brand-400"
                  : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
              )}
            >
              {interviewMode ? (
                <>
                  <ToggleRight className="w-5 h-5" /> On
                </>
              ) : (
                <>
                  <ToggleLeft className="w-5 h-5" /> Off
                </>
              )}
            </button>
          </div>

          <div className="flex-1 flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center",
                  quickRevision ? "bg-teal-500/20" : "bg-white/5"
                )}
              >
                <BookMarked className={cn("w-4 h-4", quickRevision ? "text-teal-400" : "text-gray-500")} />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Quick Revision</p>
                <p className="text-xs text-gray-500">Collapse deep sections — skim essentials fast</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setQuickRevision((p) => !p)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-300 shrink-0",
                quickRevision
                  ? "bg-teal-500/20 border-teal-500/40 text-teal-400"
                  : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
              )}
            >
              {quickRevision ? (
                <>
                  <ToggleRight className="w-5 h-5" /> On
                </>
              ) : (
                <>
                  <ToggleLeft className="w-5 h-5" /> Off
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Content sections */}
        <div className="px-4 md:px-8 space-y-4 pb-20">

          {/* Definition */}
          <ContentSection
            title="Definition"
            icon={<BookOpen className="w-5 h-5" />}
            iconColor="text-blue-400"
            defaultOpen={true}
          >
            <p className="text-gray-300 leading-relaxed text-base">{topic.definition}</p>
          </ContentSection>

          {/* Deep Explanation */}
          <ContentSection
            key={`deep-${quickRevision}`}
            title="Deep Explanation"
            icon={<Brain className="w-5 h-5" />}
            iconColor="text-purple-400"
            badge="Interview Level"
            defaultOpen={!quickRevision}
          >
            <div className="prose-dark space-y-4">
              {topic.deepExplanation.split("\n\n").map((para, i) => {
                // Handle bold headers like **Title**:
                if (para.startsWith("**")) {
                  const parts = para.split("**").filter(Boolean);
                  return (
                    <div key={i}>
                      {parts.map((part, j) =>
                        j % 2 === 0 ? (
                          <p key={j} className="text-gray-300 leading-relaxed">{part}</p>
                        ) : (
                          <h4 key={j} className="text-white font-semibold text-base mt-4 mb-1">
                            {part.replace(":", "")}:
                          </h4>
                        )
                      )}
                    </div>
                  );
                }
                return (
                  <p key={i} className="text-gray-300 leading-relaxed">
                    {para}
                  </p>
                );
              })}
            </div>
          </ContentSection>

          {/* Real-World Example */}
          <ContentSection
            title="Real-World Example"
            icon={<Code2 className="w-5 h-5" />}
            iconColor="text-green-400"
            defaultOpen={true}
          >
            <div className="p-4 rounded-xl bg-gradient-to-r from-green-500/5 to-transparent border border-green-500/10">
              <p className="text-sm font-semibold text-green-400 mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                Scenario: {topic.realWorldExample.scenario}
              </p>
              <p className="text-gray-300 leading-relaxed text-sm">{topic.realWorldExample.explanation}</p>
            </div>
          </ContentSection>

          {/* Code Examples */}
          <ContentSection
            key={`code-${quickRevision}`}
            title="Code Examples"
            icon={<Code2 className="w-5 h-5" />}
            iconColor="text-cyan-400"
            badge={`${topic.codeExamples.length} examples`}
            defaultOpen={!quickRevision}
          >
            <div className="space-y-6">
              {topic.codeExamples.map((example, index) => (
                <div key={index}>
                  <CodeBlock
                    code={example.code}
                    language={example.language}
                    title={example.title}
                    description={example.description}
                  />
                </div>
              ))}
            </div>
          </ContentSection>

          {/* Common Mistakes */}
          <ContentSection
            key={`mistakes-${quickRevision}`}
            title="Common Mistakes"
            icon={<AlertTriangle className="w-5 h-5" />}
            iconColor="text-red-400"
            defaultOpen={!quickRevision}
          >
            <CommonMistakes mistakes={topic.commonMistakes} />
          </ContentSection>

          {/* Interview Q&A */}
          <ContentSection
            key={`interview-${quickRevision}`}
            title="Interview Questions"
            icon={<MessageSquare className="w-5 h-5" />}
            iconColor="text-brand-400"
            badge={`${topic.interviewQuestions.length} questions`}
            defaultOpen={!quickRevision}
          >
            {interviewMode && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm mb-4">
                <Brain className="w-4 h-4 shrink-0" />
                <span>
                  Interview mode active — answers are hidden. Expand a question and click{" "}
                  <span className="font-semibold text-brand-200">Reveal Answer</span> when ready.
                </span>
              </div>
            )}
            <InterviewQA
              questions={topic.interviewQuestions}
              interviewMode={interviewMode}
            />
          </ContentSection>

          {/* Pro Tips */}
          <ContentSection
            title="Pro Tips"
            icon={<Lightbulb className="w-5 h-5" />}
            iconColor="text-amber-400"
            badge="Senior Insights"
            defaultOpen={true}
          >
            <ProTips tips={topic.proTips} />
          </ContentSection>

          {/* Related Topics */}
          {relatedTopics.length > 0 && (
            <ContentSection
              key={`related-${quickRevision}`}
              title="Related Topics"
              icon={<Link2 className="w-5 h-5" />}
              iconColor="text-teal-400"
              defaultOpen={!quickRevision}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedTopics.map((related) => (
                  <Link
                    key={related.id}
                    href={`/topic/${related.slug}`}
                    className="group flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 hover:bg-white/[0.06] transition-all duration-200"
                  >
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br",
                        related.color
                      )}
                    >
                      <Code2 className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm group-hover:text-brand-400 transition-colors truncate">
                        {related.title}
                      </p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{related.subtitle}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </ContentSection>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
