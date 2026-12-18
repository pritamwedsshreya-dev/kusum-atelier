/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Serif Bengali"', 'Georgia', 'serif'],
        bengali: ['"Noto Serif Bengali"', '"Hind Siliguri"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: '#FAF6F0',
        sand: '#F2EAE0',
        maroon: '#5E1922',
        gold: '#C59B43',
        goldLight: '#E5C67D',
        sindur: '#8F0B19',
        sindurDeep: '#59050E',
        sindurBright: '#B81D2A',
        charcoal: '#241B19',
      },
      boxShadow: {
        luxury: '0 20px 50px -20px rgba(36, 27, 25, 0.25)',
        sindur: '0 20px 50px -15px rgba(89, 5, 14, 0.5)',
      },
    },
  },
  plugins: [],
}
