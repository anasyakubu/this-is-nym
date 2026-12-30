/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { nym: "#0088D1", sky: "#03A9F5", deep: "#0074B7", ink: "#0B1721" },
      fontFamily: { sans: ['"Google Sans Flex Variable"', "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
