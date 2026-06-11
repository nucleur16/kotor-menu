import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        cinzel: ['var(--font-cinzel)', 'serif'],
      },
      colors: {
        'panel-dark': '#060c18',
        'panel-mid': '#091525',
        'btn-blue': '#0d3a5c',
        'btn-hover': '#1a5a8c',
        'cyan-glow': '#5bc8e8',
      },
    },
  },
  plugins: [],
}

export default config
