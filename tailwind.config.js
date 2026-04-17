/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#050508',
        surface: '#0d0d14',
        card: '#12121c',
        border: '#1e1e2e',
        accent: '#6366f1',
        'accent-2': '#a855f7',
        'accent-3': '#06b6d4',
        muted: '#4a4a6a',
        text: '#e2e2f0',
        'text-muted': '#8888aa',
      },
    },
  },
  plugins: [],
}
