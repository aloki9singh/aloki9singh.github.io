/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: "#050608",
          darker: "#090a0f",
          dark: "#0e111a",
          card: "#131724",
          cyan: "#00f0ff",
          purple: "#a855f7",
          green: "#00ff9f",
          gray: {
            300: "#94a3b8",
            400: "#64748b",
            500: "#475569",
            600: "#334155",
            700: "#1e293b",
            800: "#0f172a",
            900: "#020617",
          }
        }
      },
      boxShadow: {
        'glow-cyan': '0 0 15px rgba(0, 240, 255, 0.3)',
        'glow-purple': '0 0 15px rgba(168, 85, 247, 0.3)',
        'glow-green': '0 0 15px rgba(0, 255, 159, 0.3)',
        'glow-cyan-sm': '0 0 8px rgba(0, 240, 255, 0.2)',
        'glow-purple-sm': '0 0 8px rgba(168, 85, 247, 0.2)',
        'glow-green-sm': '0 0 8px rgba(0, 255, 159, 0.2)',
      },
      fontFamily: {
        mono: ['Fira Code', 'Courier New', 'monospace'],
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 2s infinite alternate',
      },
      keyframes: {
        glowPulse: {
          '0%': { boxShadow: '0 0 5px rgba(0, 240, 255, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.5)' },
        }
      }
    },
  },
  plugins: [],
};
