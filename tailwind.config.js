/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        industriel: {
          900: '#111827',
          800: '#1f2937',
          700: '#374151',
          600: '#4b5563',
        },
        accent: {
          orange: '#f97316',
          bleu: '#0ea5e9',
        },
      },
    },
  },
  plugins: [],
}
