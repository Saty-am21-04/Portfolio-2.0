/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace'],
      },
      colors: {
        cyber: {
          black: "#050505",
          dark: "#0a0a0a",
          surface: "#101218",
        },
        neon: {
          cyan: "#00f0ff",
          pink: "#ff0099",
          lime: "#ccff00",
        },
      },
      animation: {
        blob: "blob 7s infinite",
        gradient: "gradient 6s ease infinite",
        scan: "scan 4s linear infinite",
      },
      keyframes: {
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        scan: {
          "0%": { transform: "translateY(-10%)" },
          "100%": { transform: "translateY(320px)" },
        },
      },
    },
  },
  plugins: [],
};
