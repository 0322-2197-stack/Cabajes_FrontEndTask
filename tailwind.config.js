/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jet: '#333333',
        gray: {
          light: '#BOBEC5',
          slate: '#607D8B',
        },
        blush: '#FFEBEE',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
