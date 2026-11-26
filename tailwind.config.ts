import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#16202C",
        mist: "#EEF2F6",
        bridgewater: "#2A6F73",
        bridgewaterDark: "#3E9195",
        marigold: "#E9A23B",
        sage: "#6B8F71",
        sageDark: "#82AC88",
        ember: "#C4573E",
        emberDark: "#DB7761",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["General Sans", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "SF Mono", "Consolas", "monospace"],
      },
      fontSize: {
        xs: "12px",
        sm: "14px",
        base: "16px",
        md: "18px",
        lg: "20px",
        xl: "24px",
        "2xl": "30px",
        "3xl": "36px",
        "4xl": "48px",
        "5xl": "60px",
      },
      borderRadius: {
        sm: "8px",
        md: "14px",
        lg: "20px",
      },
      backdropBlur: {
        glass: "18px",
        glassDark: "24px",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(22,32,44,0.12)",
        glassDark: "0 8px 32px rgba(0,0,0,0.45)",
        glow: "0 0 24px rgba(233,162,59,0.35)",
        glowDark: "0 0 28px rgba(233,162,59,0.45)",
      },
      transitionTimingFunction: {
        settle: "cubic-bezier(0.34,1.56,0.64,1)",
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease-out",
        "slide-up": "slideUp 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        "slide-in-right": "slideInRight 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        "slide-in-left": "slideInLeft 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        "scale-in": "scaleIn 0.2s cubic-bezier(0.34,1.56,0.64,1)",
        "pulse-ring": "pulseRing 1.5s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        slideInRight: { from: { opacity: "0", transform: "translateX(20px)" }, to: { opacity: "1", transform: "translateX(0)" } },
        slideInLeft: { from: { opacity: "0", transform: "translateX(-20px)" }, to: { opacity: "1", transform: "translateX(0)" } },
        scaleIn: { from: { opacity: "0", transform: "scale(0.95)" }, to: { opacity: "1", transform: "scale(1)" } },
        pulseRing: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0.4" } },
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
