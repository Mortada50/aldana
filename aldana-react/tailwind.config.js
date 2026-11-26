/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        tahoma: ['Tahoma', 'Arial', 'sans-serif'],
      },
      colors: {
        'aldana': {
          'bg': '#07111c',
          'bg-dark': '#040911',
          'bg-about': '#091426',
          'bg-packages': '#061426',
          'header': '#08131f',
          'accent': '#7dd8e7',
          'accent-light': '#a1e6ef',
          'gold': '#efb63f',
          'gold-dark': '#eab23f',
        }
      },
    },
  },
  plugins: [],
}
