import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0b",
        panel: "#121214",
        soft: "#1b1c20",
        line: "#2a2c31",
        accent: "#ff8f42",
        muted: "#8f949f"
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top, rgba(255,143,66,0.22), transparent 32%), radial-gradient(circle at 80% 20%, rgba(77,169,255,0.12), transparent 24%)"
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      boxShadow: {
        panel: "0 24px 80px rgba(0, 0, 0, 0.32)"
      }
    }
  },
  plugins: []
};

export default config;
