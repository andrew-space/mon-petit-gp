import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        foreground: "#fafafa",
        card: "#111114",
        muted: "#16161b",
        border: "#24242b",
        racing: {
          DEFAULT: "#dc2626",
          dark: "#991b1b",
          glow: "#f87171"
        }
      },
      boxShadow: {
        panel: "0 20px 60px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        "racing-grid":
          "radial-gradient(circle at top, rgba(220, 38, 38, 0.18), transparent 30%), linear-gradient(180deg, rgba(255,255,255,0.02), transparent)"
      }
    }
  },
  plugins: []
};

export default config;
