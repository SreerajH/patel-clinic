import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: "#14564F",
        "teal-d": "#0E3F39",
        vital: "#3AA68B",
        "vital-d": "#2E8770",
        sand: "#F2EBDD",
        "sand-d": "#E7DCC7",
        paper: "#FCFAF5",
        ember: "#D9663B",
        "ember-d": "#C2552E",
        graphite: "#2B2F2E",
        line: "#DED6C5",
        muted: "#6B7370",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        eyebrow: ["0.72rem", { lineHeight: "1.4", letterSpacing: "0.22em" }],
      },
      maxWidth: {
        content: "1180px",
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        soft: "0 6px 22px rgba(20,86,79,0.08)",
        lift: "0 30px 70px -34px rgba(20,86,79,0.40)",
        ring: "0 0 0 1px rgba(20,86,79,0.14)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.35)", opacity: "0.35" },
        },
      },
      animation: {
        breathe: "breathe 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
