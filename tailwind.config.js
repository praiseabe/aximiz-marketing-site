/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Libre Franklin"', 'system-ui', 'sans-serif'],
        display: ['"Archivo"', '"Libre Franklin"', 'system-ui', 'sans-serif'],
      },
      colors: { ink: '#0a0a0a', paper: '#ffffff', mist: '#f4f4f2', line: '#e4e4e0', muted: '#5c5c58' },
      maxWidth: { site: '1240px' },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
