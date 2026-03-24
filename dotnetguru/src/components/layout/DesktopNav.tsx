"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { topics } from "@/data/topics";
import { cn } from "@/utils";
import { ListTree } from "lucide-react";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden xl:block w-56 shrink-0 sticky top-24 self-start">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          <ListTree className="w-3.5 h-3.5" />
          Topics
        </div>
        <nav className="space-y-0.5 max-h-[calc(100vh-8rem)] overflow-y-auto pr-1">
          {topics.map((topic) => {
            const active = pathname === `/topic/${topic.slug}`;
            return (
              <Link
                key={topic.id}
                href={`/topic/${topic.slug}`}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm transition-colors truncate",
                  active
                    ? "bg-brand-600/20 text-brand-300 border border-brand-500/30"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                )}
                title={topic.title}
              >
                {topic.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
