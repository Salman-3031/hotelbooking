/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       fontFamily: {
        // ubantu: ['Ubantu', 'sans-serif'], // 'ubantu' is the Tailwind class name you'll use
      },
      colors: {
        primary: "#2563EB",
        secondary: "#FBBF24"
      },
      container: {
        center : true,
        padding : {
          DEFAULT: "1rem",
          sm: '2rem',
          md: '3rem'
        }
      }
    },
  },
  plugins: [],
}