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
        cream: "#FFF8F3",
        "warm-white": "#FFFFFF",
        "warm-gray": "#F3ECE7",
        "paw-coral": "#FF6B6B",
        "paw-teal": "#20B2AA",
        "paw-purple": "#9B72F2",
        "paw-pink": "#FF8FA3",
        "pet-amber": "#FBBF24",
        "pet-orange": "#FF9F43",
        bark: "#3D2C2E",
        "bark-light": "#8B7E7E",
      },
      fontFamily: {
        montserrat: ["var(--font-montserrat)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-coral": "linear-gradient(135deg, #FF6B6B 0%, #FF8FA3 100%)",
        "gradient-teal": "linear-gradient(135deg, #20B2AA 0%, #9B72F2 100%)",
        "gradient-warm": "linear-gradient(135deg, #FF9F43 0%, #FF6B6B 100%)",
        "gradient-fun":
          "linear-gradient(135deg, #FF6B6B 0%, #9B72F2 50%, #20B2AA 100%)",
      },
      boxShadow: {
        "warm-sm": "0 2px 8px rgba(61, 44, 46, 0.06)",
        warm: "0 4px 16px rgba(61, 44, 46, 0.08)",
        "warm-lg": "0 8px 30px rgba(61, 44, 46, 0.12)",
        "coral-glow": "0 4px 20px rgba(255, 107, 107, 0.25)",
        "teal-glow": "0 4px 20px rgba(32, 178, 170, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
