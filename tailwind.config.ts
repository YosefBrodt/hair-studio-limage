import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#0f0f0f",
        champagne: "#c9a96e",
        offwhite: "#f5f0e8",
        "charcoal-800": "#1a1a1a",
        "charcoal-700": "#252525",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        jost: ["var(--font-jost)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "testimonials-scroll": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
      animation: {
        "testimonials-scroll": "testimonials-scroll linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
