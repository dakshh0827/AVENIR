/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F5F2EE",
        black: "#0F0F0F",
        "n-800": "#1A1A1A",
        "n-600": "#3D3D3D",
        "n-400": "#888888",
        "n-200": "#D9D6D0",
        orange: "#FF4C24",
        green: "#A8E655",
        purple: "#7B5CF5",
      },
      fontFamily: {
        display: ["Cabinet Grotesk", "sans-serif"],
        body: ["Neue Montreal", "sans-serif"],
        hand: ["Caveat", "cursive"],
        mono: ["Supply Mono", "monospace"],
      },
      fontSize: {
        "display-xl": "clamp(3.5rem, 9vw, 10rem)",
        "display-l": "clamp(2.5rem, 7vw, 8rem)",
        "display-m": "clamp(2rem, 4.5vw, 5rem)",
        "display-s": "clamp(1.5rem, 2.5vw, 2.5rem)",
      },
      borderRadius: {
        pill: "100px",
        card: "16px",
        "card-l": "20px",
      },
      boxShadow: {
        card: "0 8px 32px rgba(0,0,0,0.08)",
        "card-l": "0 24px 80px rgba(0,0,0,0.14)",
        modal: "0 40px 120px rgba(0,0,0,0.25)",
      },
      transitionTimingFunction: {
        osmo: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      animation: {
        "spin-slow": "spin 25s linear infinite",
        "spin-mid": "spin 20s linear infinite",
        marquee: "marquee 30s linear infinite",
        "pulse-dot": "pulse 2s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
}