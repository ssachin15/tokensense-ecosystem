/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#090D16',
          card: '#111827',
          border: '#1F2937',
          text: '#F3F4F6'
        },
        brand: {
          slate: '#475569',
          blue: '#2563EB',
          emerald: '#10B981',
          indigo: '#4F46E5',
          violet: '#7C3AED',
        }
      }
    },
  },
  plugins: [],
}
