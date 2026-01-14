/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif-display': ['Instrument Serif', 'serif'],
        'mono-display': ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
