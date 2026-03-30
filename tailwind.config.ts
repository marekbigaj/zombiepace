import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          accent: '#f97316',         // primary CTA, links, active states
          'accent-dark': '#ea580c',  // hover on buttons
          'accent-light': '#fdba74', // text on dark backgrounds
          'accent-muted': '#ffedd5', // rings, gradient starts
          'accent-subtle': '#fff7ed', // very light hover backgrounds
        },
        neutral: {
          bg: '#f9fafb',         // gray-50  — page background
          surface: '#ffffff',    // white    — card and header surfaces
          fill: '#f3f4f6',       // gray-100 — placeholder fills, subtle borders
          border: '#e5e7eb',     // gray-200 — main borders and dividers
          'on-dark': '#d1d5db',  // gray-300 — text on dark hero background
          subtle: '#9ca3af',     // gray-400 — very muted text (dates, hints)
          muted: '#6b7280',      // gray-500 — muted/secondary text
          secondary: '#4b5563',  // gray-600 — secondary text, nav labels
          dark: '#111827',       // gray-900 — primary text and dark surfaces
          darkest: '#030712',    // gray-950 — deepest layer in gradients
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
