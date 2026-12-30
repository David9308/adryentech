/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1630",
        technology: "#2563EB",
        skytech: "#38BDF8",
        success: "#16A34A",
        warning: "#F59E0B",
        danger: "#DC2626"
      }
    }
  },
  plugins: []
};
