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
        goa: {
          green: "#0D6E3A",
          "green-dark": "#084D28",
          "green-deep": "#063D1F",
          "green-light": "#1B8C4E",
        },
        gold: "#FFD600",
        "gold-dark": "#E6BF00",
        pink: "#E91E8A",
        "pink-light": "#FF3DA0",
        "pink-dark": "#C4176F",
        cream: "#FFF8E7",
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "sway": "sway 4s ease-in-out infinite",
        "wave": "wave 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        wave: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 214, 0, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 214, 0, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
