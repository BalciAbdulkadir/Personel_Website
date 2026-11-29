import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0e0b",
        panel: "#0f1511",
        line: "#1e2a22",
        fg: "#d6e2d9",
        dim: "#7d8f83",
        term: { DEFAULT: "#4ade80", soft: "#22c55e" },
        amber: "#fbbf24",
        cyan: "#67e8f9",
        rose: "#fb7185",
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      keyframes: {
        blink: { "0%,49%": { opacity: "1" }, "50%,100%": { opacity: "0" } },
      },
      animation: { blink: "blink 1s step-end infinite" },
    },
  },
  plugins: [],
} satisfies Config;
