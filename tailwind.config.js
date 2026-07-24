/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#ffbd39',
        secondary: '#a0f669',
        dark: {
          bg: '#0f1220',
          card: '#161a2e',
          text: '#cfd2ff',
        },
      },
      animation: {
        'heartbeat': 'heartbeat 1.6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3.5s ease-in-out infinite',
        'typing-cursor': 'typingCursor 0.5s ease-in-out infinite',
      },
      keyframes: {
        heartbeat: {
          '0%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.2)' },
          '40%': { transform: 'scale(1)' },
          '60%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)' },
        },
        glowPulse: {
          '0%': { filter: 'drop-shadow(0 0 5px rgba(230, 57, 70, 0.4))' },
          '50%': { filter: 'drop-shadow(0 0 10px rgba(230, 57, 70, 0.8))' },
          '100%': { filter: 'drop-shadow(0 0 5px rgba(230, 57, 70, 0.4))' },
        },
        typingCursor: {
          'from': { width: '5px' },
          'to': { width: '0px' },
        },
      },
    },
  },
  plugins: [],
}
