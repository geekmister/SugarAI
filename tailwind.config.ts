import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.ts',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          light: '#f8fafc',
          dark: '#0d1117'
        },
        border: {
          light: '#d1d5db',
          dark: '#30363d'
        }
      },
      boxShadow: {
        panel: '0 8px 24px rgba(15, 23, 42, 0.08)'
      }
    }
  },
  plugins: []
} satisfies Config
