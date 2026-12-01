module.exports = {
  content: ['./app/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { navy: '#2a4862', ink: '#14212c', mist: '#eaf1f4', buoy: '#f2c230', line: '#c9d6dd' },
    fontFamily: { display: ['var(--font-display)', 'system-ui', 'sans-serif'], sans: ['var(--font-body)', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
};
