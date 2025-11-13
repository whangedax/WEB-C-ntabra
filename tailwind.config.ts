// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "var(--primary)",
        "background-light": "var(--background-light)",
        "background-dark": "var(--background-dark)",
        "surface-light": "var(--surface-light)",
        "surface-dark": "var(--surface-dark)",
        "text-light-primary": "var(--text-light-primary)",
        "text-dark-primary": "var(--text-dark-primary)",
        "text-light-secondary": "var(--text-light-secondary)",
        "text-dark-secondary": "var(--text-dark-secondary)",
        "border-light": "var(--border-light)",
        "border-dark": "var(--border-dark)",
        "status-completed": "var(--status-completed)",
        "status-processing": "var(--status-processing)",
        "status-pending": "var(--status-pending)",
        "positive": "var(--positive)",
        "negative": "var(--negative)",
        "warning": "var(--warning)",
        "success": "var(--success)",
        "danger": "var(--danger)",
        "info": "var(--info)",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};
export default config;
