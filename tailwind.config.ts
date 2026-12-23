import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "var(--cv-bg)",
        surface: "var(--cv-surface)",
        raised: "var(--cv-raised)",
        hairline: "var(--cv-hairline)",
        ink: "var(--cv-text)",
        "ink-muted": "var(--cv-text-muted)",
        accent: "var(--cv-accent)",
        "accent-ink": "var(--cv-accent-ink)",
        "state-comparing": "var(--cv-state-comparing)",
        "state-swapping": "var(--cv-state-swapping)",
        "state-visited": "var(--cv-state-visited)",
        "state-final": "var(--cv-state-final)",
      },
      borderRadius: {
        control: "8px",
        sheet: "16px",
      },
      transitionTimingFunction: {
        settle: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
