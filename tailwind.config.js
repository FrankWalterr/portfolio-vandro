/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Paleta "papel": tirada do centro da imagem de referência (papel, kraft,
      // laranja, roxo e azul). Os nomes dos tokens mantêm-se: deep = fundo,
      // mist = texto, flow = destaque principal, signal = destaque secundário.
      colors: {
        deep: {
          DEFAULT: '#F1EEE8', // papel
          raised: '#E9E3D8',
          card: '#FBFAF6',
          border: '#D8CDBA',
        },
        flow: {
          DEFAULT: '#B93C0A', // laranja para texto e botões (contraste AA)
          dim: '#E8582A', // laranja vivo, só decorativo
          deep: '#9A3208',
          glow: 'rgba(232, 88, 42, 0.14)',
        },
        signal: {
          DEFAULT: '#6D4AE8', // roxo
          dim: '#5B3BD6',
          glow: 'rgba(109, 74, 232, 0.12)',
        },
        mist: {
          DEFAULT: '#1E1C1A', // tinta
          muted: '#57514A',
          faint: '#6E6559',
        },
        azul: {
          DEFAULT: '#2C86C2', // esboço da montagem
          text: '#1F6FA6',
        },
        kraft: '#DCCBAE',
        fita: '#F2A93B',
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
        'grid-pattern': 'linear-gradient(rgba(30,28,26,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(30,28,26,0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(232, 88, 42, 0.15)',
        'glow-md': '0 0 40px rgba(232, 88, 42, 0.12), 0 0 80px rgba(232, 88, 42, 0.06)',
        'glow-signal': '0 0 30px rgba(109, 74, 232, 0.15)',
      },
    },
  },
  plugins: [],
}
