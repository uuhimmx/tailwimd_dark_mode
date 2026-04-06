export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/*/.{js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif']
      }
    },
  },
  plugins: [],
}