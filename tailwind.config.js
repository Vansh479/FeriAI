/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        secondary: '#1e293b',
        accent: '#3b82f6',
        'gpt-dark': '#343541',
        'gpt-light': '#444654',
        'gpt-sidebar': '#202123',
        'gpt-blue': '#2563eb',
      },
    },
  },
  plugins: [],
};
