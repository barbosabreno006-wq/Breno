export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0a0a0a', 900: '#0d0d0d', 800: '#141414', 700: '#1c1c1c', 600: '#262626' },
        gold: { DEFAULT: '#c9a24b', light: '#e6c878', dark: '#9a762a' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(18px)' }, '100%': { opacity: 1, transform: 'none' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        slideIn: { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'none' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        fadeUp: 'fadeUp .7s ease both',
        float: 'float 6s ease-in-out infinite',
        slideIn: 'slideIn .35s cubic-bezier(.2,.8,.2,1) both',
        shimmer: 'shimmer 4s linear infinite',
      },
    },
  },
  plugins: [],
}
