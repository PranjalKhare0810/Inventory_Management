/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#14213d",
        yellow: "#fca311",
        paper: "#f8f9fa",
        green: "#2ecc40",
        accent: "#3366ff",
        grayLight: "#e5e5e5",
        vibrant: "#ff6b6b",
        soft: "#ffeedd",
      },
      boxShadow: {
        "card": "0 2px 8px #e5e5e550"
      },
      borderRadius: {
        "xl": "1rem"
      }
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
  ],
};
