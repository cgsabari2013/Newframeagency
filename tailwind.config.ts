import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        burgundy: { DEFAULT: "#2F5D1F", deep: "#1F3F14", rich: "#3F7A2A", ink: "#0E1F09" },
        orange: { DEFAULT: "#5A9E25", bright: "#8BD42A", glow: "#B8F135" },
        cream: { DEFAULT: "#F5F9EF", soft: "#FBFDF8", sand: "#E8F0DD", peach: "#E1EFD0", blush: "#D4E8BF" },
        charcoal: { DEFAULT: "#142010", soft: "#1C2A16" },
        muted: "#64705C",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', "Manrope Variable", "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.045em", tighter2: "-0.03em" },
      boxShadow: {
        soft: "0 1px 2px rgba(20,32,16,.04), 0 12px 32px -12px rgba(47,93,31,.18)",
        lift: "0 2px 4px rgba(20,32,16,.05), 0 24px 48px -16px rgba(47,93,31,.28)",
        offset: "6px 6px 0 0 #142010",
        "offset-lg": "10px 10px 0 0 #142010",
        "offset-orange": "6px 6px 0 0 #5A9E25",
        btn: "inset 0 1px 0 rgba(255,255,255,.28), 0 1px 2px rgba(31,63,20,.25), 0 8px 20px -8px rgba(90,158,37,.55)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #2F5D1F, #5A9E25)",
        "deep-gradient": "linear-gradient(135deg, #1F3F14, #3F7A2A)",
        "orange-glow": "linear-gradient(135deg, #5A9E25, #B8F135)",
        "cream-gradient": "linear-gradient(180deg, #F5F9EF, #FBFDF8)",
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
