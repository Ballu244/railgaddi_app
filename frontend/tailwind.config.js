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
        navy: {
          900: '#0B1F33',
          950: '#071522',
        },
        railway: {
          50: '#EBF5FF',
          100: '#D6EAFF',
          500: '#1769AA',
          600: '#0F5288',
          700: '#0A3B66',
        },
        amber: {
          500: '#F5A623',
          600: '#D98E19',
        },
        status: {
          success: '#16A34A',
          danger: '#DC2626',
          warning: '#F5A623',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
      }
    },
  },
  plugins: [],
}
