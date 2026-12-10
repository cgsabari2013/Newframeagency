import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        burgundy: { DEFAULT: "#0B1B3F", deep: "#0A1530", rich: "#1A47D6", ink: "#050B1C" },
        orange: { DEFAULT: "#1F5BFF", bright: "#3B7BFF", glow: "#6EA8FF" },
        cream: { DEFAULT: "#F7F8FA", soft: "#FFFFFF", sand: "#EEF1F5", peach: "#E8EDF5", blush: "#DCE4F0" },
        charcoal: { DEFAULT: "#111827", soft: "#1F2937" },
        muted: "#5F6B7E",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', "Manrope Variable", "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.045em", tighter2: "-0.03em" },
      boxShadow: {
        soft: "0 1px 2px rgba(17,24,39,.04), 0 12px 32px -12px rgba(11,27,63,.18)",
        lift: "0 2px 4px rgba(17,24,39,.05), 0 24px 48px -16px rgba(11,27,63,.28)",
        offset: "6px 6px 0 0 #111827",
        "offset-lg": "10px 10px 0 0 #111827",
        "offset-orange": "6px 6px 0 0 #1F5BFF",
        btn: "inset 0 1px 0 rgba(255,255,255,.28), 0 1px 2px rgba(10,21,48,.25), 0 8px 20px -8px rgba(31,91,255,.55)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0B1B3F, #1F5BFF)",
        "deep-gradient": "linear-gradient(135deg, #0A1530, #1A47D6)",
        "orange-glow": "linear-gradient(135deg, #1F5BFF, #6EA8FF)",
        "cream-gradient": "linear-gradient(180deg, #F7F8FA, #FFFFFF)",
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
