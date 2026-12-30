/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nym: "#0088D1",
        sky: "#03A9F5",
        vat: "#006DAE",
        indigo: "#16205E",
        ice: "#EAF5FC",
        groundnut: "#F6B93B",
      },
      fontFamily: {
        sans: ['"Geologica Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
