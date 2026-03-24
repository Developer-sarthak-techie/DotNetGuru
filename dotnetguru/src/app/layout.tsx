import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: ".NETGuru — .NET Interview Preparation Platform",
  description:
    "Master .NET interview concepts with deep explanations, real-world examples, code samples, and interview Q&A. Covering OOP, DI, EF Core, LINQ, Async/Await, Web API, JWT, Microservices, and more.",
  keywords: [
    ".NET",
    "C#",
    "ASP.NET Core",
    "interview preparation",
    "dependency injection",
    "entity framework",
    "LINQ",
    "async await",
  ],
  authors: [{ name: ".NETGuru" }],
  openGraph: {
    title: ".NETGuru — .NET Interview Preparation Platform",
    description: "Master .NET concepts with senior-level depth. Built for developers, by developers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
