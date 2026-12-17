// Props de animação partilhadas (Framer Motion). Devolvem {} quando o
// utilizador prefere movimento reduzido.

export function fadeUp(reduced, delay = 0) {
  if (reduced) return {}
  return {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.45, delay },
  }
}
