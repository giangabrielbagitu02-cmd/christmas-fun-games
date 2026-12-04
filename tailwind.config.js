/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'christmas-red': '#C62828',
        'forest-green': '#14532D',
        gold: '#F5C542',
        'snow-white': '#FFFFFF',
        'dark-bg': '#071B16',
        'pine-card': '#0C2921',
        'snow-muted': '#CBE4D8',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Figtree"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'gold-glow': '0 10px 30px -8px rgba(245, 197, 66, 0.35)',
        'red-glow': '0 10px 30px -8px rgba(198, 40, 40, 0.45)',
        'card-3d': '0 24px 50px -16px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'wonderland-radial':
          'radial-gradient(ellipse at top, rgba(20, 83, 45, 0.55) 0%, rgba(7, 27, 22, 0.96) 65%, #071B16 100%)',
      },
    },
  },
  plugins: [],
};
