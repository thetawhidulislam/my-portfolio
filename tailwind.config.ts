import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1300px",
      },
    },
    extend: {
      colors: {
        crimson: "#dc143c",
        "crimson-dark": "#b62945",
        gold: "#fc0",
        ink: "#000000",
        "body-bg": "#f2f2fc",
        "services-bg": "#e7e7fb",
        "skill-text": "#3c4761",
        muted: "#555555",
      },
      fontFamily: {
        display: ["var(--font-ubuntu)", "sans-serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      borderRadius: {
        sm: "5px",
        DEFAULT: "6px",
        lg: "10px",
      },
      keyframes: {
        mover: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-10px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        mover: "mover 1s infinite alternate",
        blink: "blink 1.1s step-end infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
