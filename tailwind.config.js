/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans:     ['"PP Neue Montreal"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mondwest: ['"PP Mondwest"', 'Georgia', 'serif'],
        mono:     ['"Geist Mono"', 'ui-monospace', 'monospace'],
        gilroy:   ['var(--font-gilroy)'],
        geist:    ['var(--font-geist-sans)'],
        'geist-mono': ['var(--font-geist-mono)'],
      },
    },
  },
  plugins: [],
}
