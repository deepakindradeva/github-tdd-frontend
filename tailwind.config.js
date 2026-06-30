/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        apple: {
          blue: '#0071e3',
          'blue-hover': '#0077ed',
          dark: '#1d1d1f',
          gray: '#86868b',
          'gray-light': '#f5f5f7',
          border: '#d2d2d7',
          'border-light': '#f0f0f2',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'apple': '0 8px 60px -12px rgba(0, 0, 0, 0.08)',
        'apple-hover': '0 12px 80px -16px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};
