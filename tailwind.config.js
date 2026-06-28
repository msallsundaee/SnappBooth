/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      colors: {
        red:     "#e8112d",
        "red-dark": "#b80e24",
        cream:   "#f7f6f1",
        ink:     "#111111",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
      },
      boxShadow: {
        theatrical: "5px 5px 0 #111",
        "theatrical-red": "5px 5px 0 #e8112d",
      },
    },
  },
  plugins: [],
}
