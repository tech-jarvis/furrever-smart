import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#0f172a",
        slate: "#1e293b",
        "electric-mint": "#06ffa5",
        "deep-cobalt": "#0ea5e9",
      },
      fontFamily: {
        montserrat: ["var(--font-montserrat)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-accent":
          "linear-gradient(135deg, #06ffa5 0%, #0ea5e9 100%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(6, 255, 165, 0.3)",
        "glow-cobalt": "0 0 20px rgba(14, 165, 233, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
