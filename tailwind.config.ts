import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#F8F2F4",
          100: "#ECDDE1",
          200: "#D8B8C1",
          300: "#C894A3",
          400: "#A9707F"
        },
        charcoal: "#1E1D1F",
        ink: "#2C2A2D",
        mist: "#FAF9F8",
        subtext: "#6B686D",
        line: "#E7E1E3"
      },
      boxShadow: {
        premium: "0 30px 90px rgba(31, 29, 31, 0.10)",
        soft: "0 18px 46px rgba(31, 29, 31, 0.065)"
      }
    }
  },
  plugins: []
};

export default config;
