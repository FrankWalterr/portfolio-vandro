import { motion } from 'framer-motion'

// Asterisco de oito raios ao lado do nome: entra a girar para o lugar e depois
// gira devagar (uma volta em 48 s, CSS .sun-spin).
export default function SunMark({ ready, reduced, delay = 0 }) {
  const rays = Array.from({ length: 8 }, (_, i) => i * 45)
  return (
    <motion.span
      className="inline-block align-top"
      style={{ width: '0.32em', height: '0.32em', marginTop: '0.12em', marginLeft: '0.04em' }}
      initial={reduced ? false : { rotate: -180, scale: 0, opacity: 0 }}
      animate={ready || reduced ? { rotate: 0, scale: 1, opacity: 1 } : undefined}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="sun-spin h-full w-full">
        {rays.map((deg) => (
          <line
            key={deg}
            x1="20"
            y1="4"
            x2="20"
            y2="15"
            stroke="currentColor"
            strokeWidth="4.2"
            strokeLinecap="round"
            transform={`rotate(${deg} 20 20)`}
          />
        ))}
      </svg>
    </motion.span>
  )
}
