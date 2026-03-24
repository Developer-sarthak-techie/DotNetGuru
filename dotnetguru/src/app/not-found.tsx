import Link from "next/link";
import { Code2, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-950 text-white flex flex-col items-center justify-center px-6">
      <div className="fixed inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="relative text-center max-w-md">
        <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 items-center justify-center mb-6 shadow-glow-blue">
          <Code2 className="w-8 h-8 text-white" />
        </div>
        <p className="text-6xl font-bold text-brand-500/40 mb-2">404</p>
        <h1 className="text-2xl font-bold text-white mb-3">Topic not found</h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          That slug does not match any topic in the library. Check the URL or return to the
          dashboard.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium transition-colors border border-brand-500/50"
        >
          <Home className="w-4 h-4" />
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
