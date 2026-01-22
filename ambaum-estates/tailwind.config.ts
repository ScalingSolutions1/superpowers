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
        // Primary Brand Colors
        navy: {
          DEFAULT: "#1e3a5f",
          50: "#f0f4f8",
          100: "#d9e2ec",
          200: "#b3c5d9",
          300: "#8da8c5",
          400: "#668bb2",
          500: "#406e9f",
          600: "#1e3a5f",
          700: "#182e4c",
          800: "#122339",
          900: "#0c1726",
          950: "#060b13",
        },
        // Gold/Accent Colors
        gold: {
          DEFAULT: "#c9a227",
          50: "#fdfbf0",
          100: "#f9f3d6",
          200: "#f2e5a8",
          300: "#ebd77a",
          400: "#e4c94c",
          500: "#c9a227",
          600: "#a1821f",
          700: "#796217",
          800: "#51410f",
          900: "#282108",
        },
        copper: {
          DEFAULT: "#b87333",
          50: "#fdf6f0",
          100: "#f9e8d6",
          200: "#f2cca8",
          300: "#e6a870",
          400: "#d98c4a",
          500: "#b87333",
          600: "#935c29",
          700: "#6e451f",
          800: "#4a2e14",
          900: "#25170a",
        },
        // Neutral/Sand Colors
        sand: {
          DEFAULT: "#f5f1eb",
          50: "#fdfcfb",
          100: "#faf8f5",
          200: "#f5f1eb",
          300: "#e8e2d9",
          400: "#d5ccc0",
          500: "#b8a99a",
          600: "#9a8a7a",
          700: "#7d6c5c",
          800: "#5f4e3e",
          900: "#412f20",
        },
        cream: "#faf8f5",
        charcoal: "#2d3436",
        slate: "#636e72",
        // Functional Colors
        success: "#27ae60",
        warning: "#f39c12",
        error: "#e74c3c",
        info: "#3498db",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "Helvetica Neue", "Arial", "sans-serif"],
        accent: ["var(--font-montserrat)", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["3rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-sm": ["2.25rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "heading-xl": ["1.875rem", { lineHeight: "1.3" }],
        "heading-lg": ["1.5rem", { lineHeight: "1.4" }],
        "heading-md": ["1.25rem", { lineHeight: "1.5" }],
        "heading-sm": ["1.125rem", { lineHeight: "1.5" }],
        "body-lg": ["1.125rem", { lineHeight: "1.7" }],
        "body-md": ["1rem", { lineHeight: "1.7" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6" }],
        "body-xs": ["0.75rem", { lineHeight: "1.5" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
      },
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        "soft": "0 2px 8px 0 rgba(0, 0, 0, 0.04), 0 4px 24px 0 rgba(0, 0, 0, 0.04)",
        "soft-md": "0 4px 12px 0 rgba(0, 0, 0, 0.05), 0 8px 32px 0 rgba(0, 0, 0, 0.05)",
        "soft-lg": "0 8px 24px 0 rgba(0, 0, 0, 0.06), 0 16px 48px 0 rgba(0, 0, 0, 0.06)",
        "soft-xl": "0 12px 32px 0 rgba(0, 0, 0, 0.08), 0 24px 64px 0 rgba(0, 0, 0, 0.08)",
        "gold": "0 4px 24px 0 rgba(201, 162, 39, 0.15)",
        "navy": "0 4px 24px 0 rgba(30, 58, 95, 0.15)",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(to right, rgba(30, 58, 95, 0.9), rgba(30, 58, 95, 0.7))",
        "hero-gradient-light": "linear-gradient(to right, rgba(30, 58, 95, 0.7), rgba(30, 58, 95, 0.4))",
        "gold-gradient": "linear-gradient(135deg, #c9a227 0%, #d4b23a 50%, #c9a227 100%)",
        "navy-gradient": "linear-gradient(135deg, #1e3a5f 0%, #2a4d7a 50%, #1e3a5f 100%)",
        "sand-gradient": "linear-gradient(180deg, #faf8f5 0%, #f5f1eb 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "fade-in-down": "fadeInDown 0.6s ease-out",
        "slide-in-left": "slideInLeft 0.5s ease-out",
        "slide-in-right": "slideInRight 0.5s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      transitionDuration: {
        "400": "400ms",
      },
      transitionTimingFunction: {
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      aspectRatio: {
        "property": "16 / 10",
        "property-tall": "3 / 4",
        "hero": "21 / 9",
      },
    },
  },
  plugins: [],
};

export default config;
