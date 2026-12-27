/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        auroze: {
          primary: '#1B4D3E',
          primaryDark: '#1B4D3E',
          mint: '#E8F5EF',
          mintDark: '#D4EDE3',
          ink: '#1A2332',
          muted: '#6B7280',
          surface: '#F5F7FA',
          card: '#FFFFFF',
          border: '#E5E7EB',
          high: '#FCE7F0',
          highText: '#BE185D',
          medium: '#FFF0E6',
          mediumText: '#C2410C',
          accentBlue: '#3B82F6',
          accentOrange: '#F97316',
          accentTeal: '#14B8A6',
        },
      },
    },
  },
  plugins: [],
};