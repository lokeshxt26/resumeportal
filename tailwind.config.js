/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['Poppins', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: {
          950: '#0D1829',
          900: '#132238',
          800: '#1B365D',
          700: '#264B7F',
        },
        brass: {
          600: '#9A7B2C',
          500: '#B5943C',
          100: '#F5EEDB',
        },
        ivory: {
          50: '#FAF9F6',
          100: '#F7F5F0',
          200: '#EAE6DF',
        }
      }
    },
  },
  plugins: [],
}
