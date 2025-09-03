import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#3b82f6",
          hover: "#2563eb"
        }
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0f172a, #1e293b)"
      }
    }
  },
  plugins: []
} satisfies Config;
