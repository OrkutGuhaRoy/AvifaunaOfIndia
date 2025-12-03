/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#F9F8F2',
          dark: '#F4F1EA',
        },
        charcoal: '#1A202C',
        'forest-green': {
          DEFAULT: '#2F855A',
          dark: '#276749',
          light: '#48BB78',
        },
        'deep-teal': {
          DEFAULT: '#2C5282',
          dark: '#2A4365',
        },
        muted: '#4A5568',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        'avian': '1rem',
      },
      boxShadow: {
        'avian': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'avian-lg': '0 10px 40px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
  safelist: [
    'text-charcoal',
    'text-muted',
    'bg-parchment',
    'bg-parchment-dark',
  ],
}
