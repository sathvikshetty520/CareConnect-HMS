/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#162033",
        mint: "#1fbf92",
        coral: "#f9735b",
        skyglass: "#e8f5ff"
      },
      boxShadow: {
        soft: "0 16px 45px rgba(22, 32, 51, 0.08)"
      }
    }
  },
  plugins: []
};
