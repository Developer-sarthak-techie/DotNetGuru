"use client";

import { useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { Copy, Check } from "lucide-react";
import { cn } from "@/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  description?: string;
  showLineNumbers?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  language = "csharp",
  title,
  description,
  showLineNumbers = true,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("rounded-xl overflow-hidden border border-white/10 bg-dark-900", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-3">
          {/* Traffic light dots */}
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <span className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div>
            {title && <p className="text-sm font-medium text-gray-200">{title}</p>}
            {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-mono bg-white/5 px-2 py-0.5 rounded">
            {language === "csharp" ? "C#" : language}
          </span>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            title="Copy code"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Code */}
      <div className="overflow-auto max-h-[600px]">
        <SyntaxHighlighter
          language={language === "csharp" ? "csharp" : language}
          style={atomOneDark}
          showLineNumbers={showLineNumbers}
          customStyle={{
            margin: 0,
            padding: "1.25rem",
            background: "transparent",
            fontSize: "0.8rem",
            lineHeight: "1.6",
          }}
          lineNumberStyle={{
            color: "#4a5568",
            minWidth: "2.5em",
            paddingRight: "1em",
            userSelect: "none",
          }}
          wrapLongLines={false}
        >
          {code.trim()}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
