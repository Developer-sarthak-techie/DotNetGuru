import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#e8f4ff",
          100: "#d1e9ff",
          200: "#a3d4ff",
          300: "#75beff",
          400: "#47a9ff",
          500: "#1993ff",
          600: "#0070f3",
          700: "#0056c2",
          800: "#003d91",
          900: "#002460",
        },
        dark: {
          950: "#020409",
          900: "#060d1a",
          800: "#0a1628",
          700: "#0e2040",
          600: "#132a58",
        },
        glow: {
          blue: "#1993ff",
          purple: "#8b5cf6",
          cyan: "#06b6d4",
          green: "#10b981",
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(25, 147, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(25, 147, 255, 0.05) 1px, transparent 1px)",
        "hero-gradient":
          "radial-gradient(ellipse at top, #0e2040 0%, #060d1a 50%, #020409 100%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
        "glow-gradient":
          "radial-gradient(circle, rgba(25, 147, 255, 0.15) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid-size": "40px 40px",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(25, 147, 255, 0.3)" },
          "100%": { boxShadow: "0 0 20px rgba(25, 147, 255, 0.8), 0 0 40px rgba(25, 147, 255, 0.4)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        "glow-blue": "0 0 20px rgba(25, 147, 255, 0.4), 0 0 40px rgba(25, 147, 255, 0.2)",
        "glow-purple": "0 0 20px rgba(139, 92, 246, 0.4), 0 0 40px rgba(139, 92, 246, 0.2)",
        "glow-cyan": "0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2)",
        "glow-green": "0 0 20px rgba(16, 185, 129, 0.4), 0 0 40px rgba(16, 185, 129, 0.2)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
