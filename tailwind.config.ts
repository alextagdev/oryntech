import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'oryn-purple': '#6B21A8',
        'oryn-violet': '#7C3AED',
        'oryn-blue': '#3B82F6',
        'oryn-cyan': '#06B6D4',
      },
      animation: {
        'scroll-left': 'scrollLeft 40s linear infinite',
        'shooting-star': 'shootingStar 3s linear infinite',
      },
      keyframes: {
        scrollLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shootingStar: {
          '0%': { transform: 'translateX(0) translateY(0)', opacity: '1' },
          '100%': { transform: 'translateX(-500px) translateY(200px)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
export default config
