const flowbite = require("flowbite/plugin");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  darkMode: 'class',
  theme: {
    darkMode: 'class',
    extend: {
      colors: {
        mintGreen: "#B2DFDB",
        deepNavy: "#0D1B2A",
        steelGray: "#3A4750",
        softSilver: "#E5E5E5",
        charcoal: "#212121", 
        darkBackground: "#374151",
      },
      screens: {
        tall: { raw: "(min-height: 1800px)" },
      },
    },
  },
  plugins: [flowbite],
};