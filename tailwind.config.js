/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#18242C', // Midnight Ink
          deep: '#10181E',
          light: '#23323D',
          muted: '#404B52',
        },
        forest: {
          DEFAULT: '#263C35', // Deep Forest
          dark: '#1B2C26',
          light: '#365147',
          surface: '#1E302A',
        },
        paper: {
          DEFAULT: '#F4EFE4', // Antique Paper
          warm: '#E9DFCC',   // Warm Parchment
          light: '#FAF7F0',
          dark: '#DDD0BA',
        },
        'warm-parchment': '#E9DFCC', // alias for paper-warm, used in border/bg utilities
        terracotta: {
          DEFAULT: '#B86F54', // Muted Terracotta
          dark: '#9E583F',
          light: '#C97E63',
          soft: '#F4E9E4',
        },
        brass: {
          DEFAULT: '#B39A68', // Brass Gold
          light: '#C9B383',
          dark: '#967F4F',
          muted: '#D8C7A4',
        },
        sage: {
          DEFAULT: '#A8B3A0', // Soft Sage
          light: '#C1CABE',
          dark: '#8C9784',
          soft: '#EAF0E8',
        },
        graphite: {
          DEFAULT: '#343A3D', // Graphite
          light: '#51585B',
          dark: '#24292B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Playfair Display', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'book': '0 8px 30px rgba(24, 36, 44, 0.08), 0 1px 3px rgba(24, 36, 44, 0.05)',
        'book-hover': '0 20px 40px rgba(24, 36, 44, 0.14), 0 4px 10px rgba(24, 36, 44, 0.08)',
        'editorial': '0 4px 20px -2px rgba(24, 36, 44, 0.06)',
        'inner-paper': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.04)',
      },
      backgroundImage: {
        'paper-grain': 'radial-gradient(#18242C 0.5px, transparent 0.5px)',
      }
    },
  },
  plugins: [],
};