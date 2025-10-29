/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          yellow: '#FBBF24',
          black: '#000000',
          gray: '#1F2937',
        },
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
}
