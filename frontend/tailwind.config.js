/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cv: {
          bg: "#14181C",
          surface: "#1B2228",
          card: "#2C3440",
          border: "#445566",
          muted: "#99AABB",
          text: "#D8E0E8",
          green: "#00E054",
          orange: "#FF8000",
          blue: "#40BCF4",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        serif: ["Tinos", "Georgia", "serif"],
      },
      boxShadow: {
        poster: "0 10px 25px -5px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08)",
      },
    },
  },
  plugins: [],
};

