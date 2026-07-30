import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'] },
      colors: {
        aria: { ink: '#111827', sand: '#F8F3EA', gold: '#F5B860', plum: '#5B4BE8', ocean: '#0EA5E9' }
      },
      boxShadow: { glow: '0 24px 80px rgba(91,75,232,.25)' },
      animation: { 'fade-up': 'fadeUp .6s ease both', 'typing': 'typing 1.2s infinite ease-in-out' },
      keyframes: {
        fadeUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        typing: { '0%,80%,100%': { transform: 'scale(.7)', opacity: '.5' }, '40%': { transform: 'scale(1)', opacity: '1' } }
      }
    }
  },
  plugins: []
};
export default config;
