import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-orange': '#E8520A',
        'brand-dark': '#0A0A0A',
        'brand-charcoal': '#1A1A1A',
        'brand-ash': '#2D2D2D',
        'brand-smoke': '#6B6B6B',
        'brand-cream': '#F5F0EB',
        'brand-trail': '#8B6914',
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'Impact', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        accent: ['var(--font-permanent-marker)', 'cursive'],
      },
      fontSize: {
        hero: ['clamp(56px,10vw,120px)', { lineHeight: '0.95', letterSpacing: '0.02em' }],
        display: ['clamp(36px,6vw,72px)', { lineHeight: '1', letterSpacing: '0.02em' }],
        heading: ['clamp(24px,4vw,40px)', { lineHeight: '1.1', letterSpacing: '0.02em' }],
      },
      spacing: {
        'section': 'clamp(80px,12vw,160px)',
        'nav': '72px',
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
        'bounce-down': 'bounceDown 1.5s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 0px rgba(232,82,10,0)' },
          '50%': { boxShadow: '0 0 30px rgba(232,82,10,0.6)' },
        },
        bounceDown: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      boxShadow: {
        'orange-glow': '0 0 60px rgba(232,82,10,0.3)',
        'orange-glow-sm': '0 0 20px rgba(232,82,10,0.4)',
      },
    },
  },
  plugins: [],
}

export default config
