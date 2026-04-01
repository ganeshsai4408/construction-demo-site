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
        "win-teal": "#008080",
        "win-gray": "#d4d0c8",
        "win-navy": "#000080",
        "win-highlight": "#ffffff",
        "win-shadow": "#808080",
        "win-darker": "#404040",
      },
      fontFamily: {
        sans: ["Tahoma", "Verdana", "Arial", "sans-serif"],
        mono: ["Courier New", "Courier", "monospace"],
      },
      animation: {
        "blink": "blink 1s step-end infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
