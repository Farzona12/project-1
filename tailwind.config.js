/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {},
    screens: {
      "tel": { max: "510px" },
      "comp": { min: "511px" },
    }
  },
  plugins: [],
}

