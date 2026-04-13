import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff5f5",
          100: "#ffe3e3",
          600: "#b4232f",
          700: "#8f1b24",
          900: "#4a0c12"
        },
        ink: "#131518"
      },
      boxShadow: {
        card: "0 8px 30px rgba(18, 23, 33, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
