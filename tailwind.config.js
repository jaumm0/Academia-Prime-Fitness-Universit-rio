/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        terracota: '#FF6A00',
        verde: '#C6FF00',
        cinza: '#2A2D33',
        offwhite: '#FFFFFF',
        areia: '#F2F2F2',
        escuro: '#121417',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        corpo: ['"Source Sans 3"', 'Source Sans Pro', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        suave: '0 1px 3px rgba(0, 0, 0, 0.12), 0 12px 32px rgba(0, 0, 0, 0.18)',
        punch: '0 10px 30px rgba(198, 255, 0, 0.25)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
}