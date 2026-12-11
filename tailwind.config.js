export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        white: 'rgb(var(--fg) / <alpha-value>)',
        ink: { DEFAULT: 'rgb(var(--bg) / <alpha-value>)', 900: 'rgb(var(--bg9) / <alpha-value>)', 800: 'rgb(var(--bg8) / <alpha-value>)', 700: 'rgb(var(--bg7) / <alpha-value>)', 600: 'rgb(var(--bg6) / <alpha-value>)' },
        gold: { DEFAULT: '#9a7a22', light: '#c9a24b', dark: '#7d6120' },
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
