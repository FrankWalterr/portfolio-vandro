import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function SectionHeading({ id, label, title, description, align = 'left', className = '' }) {
  const reduced = useReducedMotion()
  const alignClass = align === 'center' ? 'text-center mx-auto' : ''

  return (
    <motion.header
      className={`mb-12 max-w-2xl ${alignClass} ${className}`}
      initial={reduced ? {} : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      {label && (
        <p data-build="type" className="mb-3 w-fit text-xs font-semibold uppercase tracking-[0.16em] text-flow">{label}</p>
      )}
      <h2 id={id} className="font-display text-display-lg font-semibold text-mist">
        {title}
      </h2>
      {description && <p data-build className="mt-4 text-base leading-relaxed text-mist-muted">{description}</p>}
    </motion.header>
  )
}
