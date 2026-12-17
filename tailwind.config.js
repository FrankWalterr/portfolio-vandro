/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        deep: {
          DEFAULT: '#0A0713',
          raised: '#110C1E',
          card: '#171128',
          border: '#2A2140',
        },
        flow: {
          DEFAULT: '#8F72FF',
          dim: '#6C4CF5',
          deep: '#5A3AE0',
          glow: 'rgba(143, 114, 255, 0.15)',
        },
        signal: {
          DEFAULT: '#E879F9',
          dim: '#C026D3',
          glow: 'rgba(232, 121, 249, 0.12)',
        },
        mist: {
          DEFAULT: '#EDEAF5',
          muted: '#A6A0BD',
          faint: '#7A7393',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        script: ['"Great Vibes"', 'cursive'],
      },
      fontSize: {
        'display-xl': ['clamp(2.25rem, 5vw, 3.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(1.75rem, 3.5vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.25rem, 2.5vw, 1.75rem)', { lineHeight: '1.25' }],
      },
      spacing: {
        section: 'clamp(4rem, 10vw, 7rem)',
      },
      maxWidth: {
        content: '72rem',
      },
      animation: {
        'pulse-flow': 'pulse-flow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-flow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(143,114,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(143,114,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(143, 114, 255, 0.15)',
        'glow-md': '0 0 40px rgba(143, 114, 255, 0.12), 0 0 80px rgba(143, 114, 255, 0.06)',
        'glow-signal': '0 0 30px rgba(232, 121, 249, 0.15)',
      },
    },
  },
  plugins: [],
}
