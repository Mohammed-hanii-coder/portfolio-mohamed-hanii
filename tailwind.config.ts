import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Cabinet Grotesk for all display/heading use
        sans:    ["var(--font-inter)",    "system-ui", "sans-serif"],
        display: ["var(--font-cabinet)",  "var(--font-inter)", "sans-serif"],
        cabinet: ["var(--font-cabinet)",  "var(--font-inter)", "sans-serif"],
        cursive: ["var(--font-caveat)",   "cursive"],
      },
      spacing: {
        "13": "3.25rem",
        "18": "4.5rem",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
      },
      transitionTimingFunction: {
        "cinema":  "cubic-bezier(0.16, 1, 0.3, 1)",
        "premium": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      scale: {
        "102": "1.02",
        "103": "1.03",
        "107": "1.07",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        "glow-blue":   "0 0 24px rgba(77,139,245,0.28)",
        "card-dark":   "0 4px 24px rgba(0,0,0,0.45)",
        "card-hover":  "0 20px 56px rgba(0,0,0,0.55)",
        "card-light":  "0 2px 16px rgba(0,0,0,0.09)",
        "card-light-hover": "0 12px 40px rgba(0,0,0,0.15)",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "blink":       "blink 1.1s step-end infinite",
        "float":       "float 7s ease-in-out infinite",
        "float-slow":  "float 9s ease-in-out infinite",
        "float-alt":   "float 7s ease-in-out infinite 1.5s",
      },
    },
  },
  plugins: [],
};

export default config;
