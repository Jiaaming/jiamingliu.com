/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        body: ['"Helvetica Neue"', 'Inter', 'system-ui', 'sans-serif'],
        accent: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: '#292824',
        muted: '#716e67',
        panel: '#f1efe8',
        border: '#e8e5de',
        accent: '#a05238',
      },
      boxShadow: {
        soft: '0 15px 40px rgba(17, 24, 39, 0.08)',
      },
    },
  },
  plugins: [],
}
