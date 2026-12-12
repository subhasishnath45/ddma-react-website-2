/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  corePlugins: {
    // Keep Bootstrap's base styles and component layout from being reset by Tailwind Preflight.
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#172554",
          teal: "#0F766E",
          amber: "#F59E0B",
        },
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
