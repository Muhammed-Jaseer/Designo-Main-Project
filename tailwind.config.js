/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '320px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        'touch': { 'raw': '(hover: none) and (pointer: coarse)' },
        'no-touch': { 'raw': '(hover: hover) and (pointer: fine)' },
      },
      colors: {
        'designo-black': '#0a0a0a',
        'designo-dark': '#1a1a1a',
        'designo-darker': '#0f0f0f',
        'designo-blue': '#00d9ff',
        'designo-blue-dark': '#0099cc',
        'designo-blue-light': '#33e6ff',
        'designo-gray': '#2a2a2a',
        'designo-gray-light': '#3a3a3a',
        'designo-gray-lighter': '#4a4a4a',
      },
      boxShadow: {
        'designo-sm': '0 2px 8px rgba(0, 217, 255, 0.1)',
        'designo-md': '0 4px 16px rgba(0, 217, 255, 0.15)',
        'designo-lg': '0 8px 24px rgba(0, 217, 255, 0.2)',
      },
      borderColor: {
        'designo-blue': '#00d9ff',
        'designo-gray': '#2a2a2a',
      },
      spacing: {
        'safe-top': 'max(1rem, env(safe-area-inset-top))',
        'safe-bottom': 'max(1rem, env(safe-area-inset-bottom))',
      },
    },
  },
  plugins: [],
}
