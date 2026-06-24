/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "2rem",
        lg: "4rem",
        xl: "5rem",
      },
    },
    extend: {
      colors: {
        brand: {
          black: "#1a1a1a",
          gold: "#c9a96e",
          "gold-light": "#dfc08a",
          "gold-dark": "#a88a52",
          white: "#fafafa",
          cream: "#f5f0e8",
          matcha: "#7db178",
          vermillion: "#c44536",
        },
        admin: {
          surface: "#222222",
          "surface-light": "#2a2a2a",
          border: "rgba(255,255,255,0.1)",
        },
      },
      fontFamily: {
        display: ["DM Sans", "system-ui", "sans-serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
