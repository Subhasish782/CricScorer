import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cricket: {
          green: "#00a651",
          "green-dark": "#00843d",
          cream: "#f5f0e6",
          pitch: "#2d5016",
          gold: "#ffb81c",
          red: "#e63946",
        },
      },
      fontFamily: {
        score: ["var(--font-score)", "monospace"],
        sport: ["var(--font-sport)", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
