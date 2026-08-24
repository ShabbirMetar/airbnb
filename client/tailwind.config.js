/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        airbnb: { primary: "#FF385C", dark: "#E31C5F", black: "#222222", gray: "#717171", light: "#F7F7F7", border: "#DDDDDD" }
      },
      fontFamily: { sans: ["Airbnb Cereal", "Circular", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"] },
      boxShadow: { card: "0 6px 16px rgba(0, 0, 0, 0.12)" }
    }
  },
  plugins: []
};
