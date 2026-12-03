/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace'], // Using Space Grotesk for headers/tech text
      },
      colors: {
        cyber: {
          black: "#050505", // Slightly darker than before
          dark: "#0a0a0a",
        },
        neon: {
          cyan: "#00f0ff",   // Brighter Cyan
          pink: "#ff0099",   // Brighter Pink
          lime: "#ccff00",   // Brighter Lime
        }
      },
      animation: {
        blob: "blob 7s infinite", // <--- NEW ANIMATION
      },
      keyframes: {
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
      },
    },
  },
  plugins: [],
};