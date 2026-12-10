import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        burgundy: { DEFAULT: "#0A0A0A", deep: "#050505", rich: "#1A1A1A", ink: "#000000" },
        orange: { DEFAULT: "#FFCC00", bright: "#FFD84D", glow: "#FFDD33" },
        cream: { DEFAULT: "#FAFAF7", soft: "#FFFFFF", sand: "#F2F2EF", peach: "#FFF6CC", blush: "#FFEFA3" },
        charcoal: { DEFAULT: "#111111", soft: "#1C1C1C" },
        muted: "#666666",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', "Manrope Variable", "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.045em", tighter2: "-0.03em" },
      boxShadow: {
        soft: "0 1px 2px rgba(17,17,17,.04), 0 12px 32px -12px rgba(0,0,0,.18)",
        lift: "0 2px 4px rgba(17,17,17,.05), 0 24px 48px -16px rgba(0,0,0,.28)",
        offset: "6px 6px 0 0 #111111",
        "offset-lg": "10px 10px 0 0 #111111",
        "offset-orange": "6px 6px 0 0 #FFCC00",
        btn: "inset 0 1px 0 rgba(255,255,255,.28), 0 1px 2px rgba(0,0,0,.25), 0 8px 20px -8px rgba(255,204,0,.55)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #FFCC00, #FFB800)",
        "deep-gradient": "linear-gradient(135deg, #050505, #1A1A1A)",
        "orange-glow": "linear-gradient(135deg, #FFCC00, #FFDD33)",
        "cream-gradient": "linear-gradient(180deg, #FAFAF7, #FFFFFF)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        floatY: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        ping2: { "0%": { transform: "scale(.6)", opacity: ".7" }, "100%": { transform: "scale(1.8)", opacity: "0" } },
        dash: { to: { strokeDashoffset: "-40" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      animation: {
        "spin-slow": "spinSlow 18s linear infinite",
        float: "floatY 6s ease-in-out infinite",
        "float-slow": "floatY 9s ease-in-out infinite",
        ping2: "ping2 2.2s cubic-bezier(0,0,.2,1) infinite",
        dash: "dash 1.6s linear infinite",
        blink: "blink 1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
