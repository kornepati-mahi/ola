/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#000000',
        surface: '#0A0A0A',
        ivory: '#FFFFFF',
        monochrome: {
          50: '#FFFFFF',
          100: '#F4F4F5',
          200: '#E4E4E7',
          300: '#D4D4D8',
          400: '#A1A1AA',
          500: '#71717A',
          600: '#52525B',
          700: '#3F3F46',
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
        'glow-white': '0 0 38px -10px rgba(255, 255, 255, 0.42)',
        'glow-soft': '0 20px 60px -28px rgba(255, 255, 255, 0.25)',
        'card': '0 30px 60px -40px rgba(0, 0, 0, 0.95)',
        'card-hover': '0 40px 80px -40px rgba(0, 0, 0, 1)',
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
