import { motion, useTransform } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

// Uma camada da cena. O elemento de fora trata do parallax do cursor e da saída
// com o scroll; o de dentro trata da entrada (sobe e aparece quando a cena está pronta).
//   depth: quanto segue o cursor (0 a 1) · exit: quanto sobe na saída (em alturas de ecrã)
//   scale: quanto cresce/encolhe na saída · fade: [início, fim] do desaparecimento
//   enter: { delay, y } da entrada (y em px)
export default function Layer({
  progress,
  mx,
  my,
  depth = 0,
  exit = 0,
  scale = 0,
  fade,
  enter,
  ready,
  reduced,
  className = '',
  children,
}) {
  const x = useTransform(mx, (v) => -v * 26 * depth)
  const y = useTransform([progress, my], ([p, m]) => -p * exit * window.innerHeight - m * 14 * depth)
  const s = useTransform(progress, (p) => 1 + p * scale)
  const opacity = useTransform(progress, fade ?? [2, 3], [1, 0])

  const entrance = !enter || reduced
    ? {}
    : {
        initial: { opacity: 0, y: enter.y ?? 60 },
        animate: ready ? { opacity: 1, y: 0 } : undefined,
        transition: { duration: enter.duration ?? 1.4, delay: enter.delay ?? 0, ease: EASE },
      }

  return (
    <motion.div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={reduced ? undefined : { x, y, scale: s, opacity }}
      aria-hidden="true"
    >
      <motion.div className="absolute inset-0" {...entrance}>
        {children}
      </motion.div>
    </motion.div>
  )
}
