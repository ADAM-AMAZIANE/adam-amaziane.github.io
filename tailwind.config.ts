import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#050508",
        panel: "#0a0a13",
        ink: "#e6e9f2",
        mute: "#8b93a7",
        neon: "#22d3ee",
        iris: "#a78bfa",
        line: "rgba(148,163,184,0.14)"
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      animation: {
        marquee: "marquee 42s linear infinite",
        "marquee-rev": "marquee-rev 48s linear infinite",
        blink: "blink 1.1s step-end infinite",
        "pulse-slow": "pulseSlow 2.4s ease-in-out infinite"
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" }
        },
        "marquee-rev": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" }
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" }
        },
        pulseSlow: {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "1" }
        }
      }
    }
  },
  plugins: []
};

export default config;
