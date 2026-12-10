import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        burgundy: { DEFAULT: "#790C13", deep: "#650A10", rich: "#970F1B", ink: "#3A0509" },
        orange: { DEFAULT: "#F0440B", bright: "#FF4B16", glow: "#FF713A" },
        cream: { DEFAULT: "#FFF8F0", soft: "#FFFCF8", sand: "#F5E9DC", peach: "#FCE2D3", blush: "#F8D7CC" },
        charcoal: { DEFAULT: "#242222", soft: "#2F2C2C" },
        muted: "#77716F",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', "Manrope Variable", "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.045em", tighter2: "-0.03em" },
      boxShadow: {
        soft: "0 1px 2px rgba(36,34,34,.04), 0 12px 32px -12px rgba(121,12,19,.18)",
        lift: "0 2px 4px rgba(36,34,34,.05), 0 24px 48px -16px rgba(121,12,19,.28)",
        offset: "6px 6px 0 0 #242222",
        "offset-lg": "10px 10px 0 0 #242222",
        "offset-orange": "6px 6px 0 0 #F0440B",
        btn: "inset 0 1px 0 rgba(255,255,255,.28), 0 1px 2px rgba(101,10,16,.25), 0 8px 20px -8px rgba(240,68,11,.55)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #790C13, #F0440B)",
        "deep-gradient": "linear-gradient(135deg, #650A10, #970F1B)",
        "orange-glow": "linear-gradient(135deg, #F0440B, #FF713A)",
        "cream-gradient": "linear-gradient(180deg, #FFF8F0, #FFFCF8)",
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
