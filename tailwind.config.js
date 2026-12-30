/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { nym: "#0088D1", sky: "#03A9F5", deep: "#0070B0", ink: "#12171B" },
      fontFamily: { sans: ['"Archivo Variable"', "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
