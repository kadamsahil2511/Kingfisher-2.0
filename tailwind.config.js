/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        '3xl': '1600px',
        '4xl': '2000px',
        'ultrawide': '2400px',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
        'ultrawide': '2400px',
      }
    },
  },
  plugins: [],
};
