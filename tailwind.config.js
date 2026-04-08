export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          charcoal: '#0B0F14',
          panel: '#111827',
          panelHeader: '#1F2937',
        },
        accent: {
          blue: '#3B82F6',   // muted electric blue
          cyan: '#06B6D4',   // soft cyan
          violet: '#8B5CF6', // subtle violet
        }
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
