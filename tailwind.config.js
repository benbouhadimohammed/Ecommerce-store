/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C8A96E', // Doré / Beige accent
          dark: '#B09259',
          light: '#DBC396',
        },
        dark: {
          DEFAULT: '#0A0A0A', // Noir profond
          surface: '#1A1A1A', // Noir de surface
          surfaceLight: '#262626', // Noir de surface plus clair
          border: '#333333',
        },
        accent: {
          success: '#10B981', // Vert succès
          error: '#EF4444', // Rouge erreur
          warning: '#F59E0B', // Orange warning
          info: '#3B82F6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
