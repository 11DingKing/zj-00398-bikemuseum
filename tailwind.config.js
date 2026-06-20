/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        rust: {
          50: "#fdf2ee",
          100: "#fbe4da",
          200: "#f5c4b0",
          300: "#efa07f",
          400: "#cf7a55",
          500: "#8B2500",
          600: "#7a2000",
          700: "#5c1800",
          800: "#3d1000",
          900: "#1f0800",
        },
        copper: {
          50: "#faf6f1",
          100: "#f0e4d0",
          200: "#e0c9a1",
          300: "#d4b07d",
          400: "#C4956A",
          500: "#b07d52",
          600: "#966742",
          700: "#7a5235",
          800: "#5e3e28",
          900: "#42291b",
        },
        industry: {
          50: "#f0f0f0",
          100: "#d9d9d9",
          200: "#b3b3b3",
          300: "#8c8c8c",
          400: "#666666",
          500: "#3A3A3A",
          600: "#2e2e2e",
          700: "#232323",
          800: "#1A1A1A",
          900: "#111111",
        },
        parchment: "#F5F0E8",
        moss: "#4A6741",
      },
      fontFamily: {
        display: ['"ZCOOL XiaoWei"', "serif"],
        body: ['"Noto Serif SC"', "serif"],
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        "spin-slower": "spin 30s linear infinite",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-left": "slideLeft 0.4s ease-out forwards",
        "slide-right": "slideRight 0.4s ease-out forwards",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "count-up": "countUp 1.5s ease-out forwards",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideLeft: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 5px rgba(196,149,106,0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(196,149,106,0.6)" },
        },
      },
    },
  },
  plugins: [],
};
