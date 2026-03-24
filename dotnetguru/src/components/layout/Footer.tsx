import { Code2, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark-900/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <p className="font-bold text-white">
                .NET<span className="text-brand-400">Guru</span>
              </p>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              A comprehensive .NET interview preparation platform covering core concepts,
              real-world patterns, and senior-level insights.
            </p>
          </div>

          {/* Topics */}
          <div>
            <p className="text-sm font-semibold text-gray-300 mb-3">Core Topics</p>
            <ul className="space-y-2">
              {["OOP Concepts", "Dependency Injection", "Entity Framework", "LINQ", "Async/Await"].map(
                (topic) => (
                  <li key={topic}>
                    <span className="text-sm text-gray-500 hover:text-gray-300 transition-colors cursor-pointer">
                      {topic}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="text-sm font-semibold text-gray-300 mb-3">Resources</p>
            <ul className="space-y-2">
              {[
                { label: "Microsoft .NET Docs", href: "https://docs.microsoft.com/dotnet" },
                { label: "C# Language Reference", href: "https://docs.microsoft.com/csharp" },
                { label: "ASP.NET Core Docs", href: "https://docs.microsoft.com/aspnet/core" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-brand-400 transition-colors"
                  >
                    {item.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600 flex items-center gap-1.5">
            Built with <Heart className="w-3 h-3 text-red-500" /> for .NET developers
          </p>
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} .NETGuru. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
