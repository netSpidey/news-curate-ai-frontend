/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#06131f',
        flare: '#f97316',
        mist: '#dbeafe'
      },
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 42, 0.18)'
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at top left, rgba(56, 189, 248, 0.16), transparent 34%), radial-gradient(circle at top right, rgba(249, 115, 22, 0.18), transparent 28%), linear-gradient(180deg, rgba(2, 6, 23, 0.94), rgba(15, 23, 42, 0.98))'
      }
    }
  },
  plugins: []
};
