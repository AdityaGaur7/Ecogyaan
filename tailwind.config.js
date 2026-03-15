/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)'],
        display: ['var(--font-display)'],
      },
      colors: {
        forest: {
          50: '#f0f7f0',
          100: '#dceddc',
          200: '#bbd9bb',
          300: '#8fbf8f',
          400: '#5ea05e',
          500: '#3d7a3d',
          600: '#2d5f2d',
          700: '#244d24',
          800: '#1e3e1e',
          900: '#183318',
        },
        earth: {
          50: '#faf7f2',
          100: '#f2ebe0',
          200: '#e4d5be',
          300: '#d4b994',
          400: '#c39a6a',
          500: '#b07d4a',
          600: '#96663a',
          700: '#7a5030',
          800: '#644229',
          900: '#533726',
        },
      },
    },
  },
  plugins: [],
}
