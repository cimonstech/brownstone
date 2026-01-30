import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2b1f18",
        "background-light": "#f7f7f6",
        "background-dark": "#1c1816",
        ivory: "#f3efe9",
        taupe: "#7a6a5c",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
