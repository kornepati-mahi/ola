/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#060606',
        surface: '#0B0B0C',
        ivory: '#EDE8E0',
        rosegold: '#C9A05C',
        gold: {
          50: '#FBF5E9',
          100: '#F6E9CF',
          200: '#EEDCAE',
          300: '#E4C988',
          400: '#D9B368',
          500: '#C9A05C',
          600: '#A87F41',
          700: '#85612F',
        },
      },
      fontFamily: {
        display: ['"Google Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Google Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Google Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        'glow-gold': '0 0 40px -12px rgba(201, 160, 92, 0.55)',
        'glow-soft': '0 20px 60px -30px rgba(201, 160, 92, 0.45)',
        'card': '0 30px 60px -40px rgba(0, 0, 0, 0.9)',
        'card-hover': '0 40px 80px -40px rgba(0, 0, 0, 0.95)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 3.5s linear infinite',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'pulse-ring': 'pulse-ring 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};
