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
        ink: '#25241f',
        muted: '#6b6860',
        panel: '#f1efe8',
        border: '#dfddd5',
        accent: '#994629',
      },
      boxShadow: {
        soft: '0 15px 40px rgba(17, 24, 39, 0.08)',
      },
    },
  },
  plugins: [],
}
