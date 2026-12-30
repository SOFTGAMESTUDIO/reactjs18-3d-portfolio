/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Obsidian & Burnished Gold dark-mode tokens
        primary: "#0F131C",
        surface: "#262A33",
        "surface-lowest": "#0A0E17",
        "surface-low": "#181C25",
        "surface-card": "#1C2029",
        "surface-high": "#262A33",
        "surface-highest": "#31353F",
        "surface-variant": "#504538",
        tertiary: "#181C25",
        "black-100": "#1C2029",
        "black-200": "#0A0E17",
        "white-100": "#DFE2EF",
        cream: "#DFE2EF",
        "cream-muted": "#D4C4B2",
        secondary: "#9D8E7E",
        gold: "#F9BB68",
        "gold-dim": "#D49B4B",
        "on-gold": "#452B00",
        teal: "#95D2C8",
        "teal-container": "#095048",
        "teal-muted": "#84C0B7",
        terracotta: "#FFB59E",
        "terracotta-dim": "#ED8C6D",
        accent: "#F9BB68",
        "accent-blue": "#95D2C8",
        "outline-warm": "#504538",
      },
      fontFamily: {
        serif: ['"Crimson Pro"', "Georgia", "serif"],
        sans: ['"Recursive"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"Spline Sans Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0px 16px 40px -20px rgba(10, 14, 23, 0.7)",
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
};
