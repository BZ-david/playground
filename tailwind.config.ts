import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-primary": "var(--brand-primary)",
        "brand-secondary": "var(--brand-secondary)",
        "brand-accent": "var(--brand-accent)",
        "brand-gradient": "var(--brand-gradient)",
        "brand-gradient-hover": "var(--brand-gradient-hover)",

        "brand-text": "var(--brand-text)",
        "brand-background": "var(--brand-background)",
        "brand-danger": "var(--brand-danger)",
        "brand-success": "var(--brand-success)",
        "brand-info": "var(--brand-info)",
        "brand-warning": "var(--brand-warning)",
      },
    },
  },
  plugins: [],
} satisfies Config;
