/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './src/**/*.{css,js}'],
  theme: {
    extend: {
      screens: {
        xs: '480px',
      },
      fontFamily: {
        exo2: ['"Exo 2"', 'sans-serif'],
      },
      scale: {
        102: '1.02',
        105: '1.05',
      },
      boxShadow: {
        'element-one': '#00000030 0 10px 20px, #0000003b 0 3px 3px',
        'element-two': '#00000030 0 10px 20px, #0000003b 0 6px 6px',
      },
      keyframes: {
        routeIn: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'route-in': 'routeIn .35s ease-out both',
      },
    },
  },
  plugins: [],
};
