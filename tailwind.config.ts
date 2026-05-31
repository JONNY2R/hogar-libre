import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101010",
        gold: "#D7A63D",
        bronze: "#806D44",
        cream: "#F8F3E6",
        clay: "#B25E3B",
        pine: "#1F5B4D"
      },
      boxShadow: {
        soft: "0 24px 70px rgba(16, 20, 24, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
