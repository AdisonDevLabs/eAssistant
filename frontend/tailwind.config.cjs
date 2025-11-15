/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // Define primary and secondary colors (Example)
      colors: {
        // Primary (e.g., for buttons, links, emphasis)
        primary: '#5D00E1',
        secondary: '#FFC700',
      },
    },
  },
  plugins: [],
}