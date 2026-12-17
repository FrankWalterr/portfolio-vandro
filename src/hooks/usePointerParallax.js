import { useEffect } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

// Posição do cursor normalizada (-1 a 1, centro = 0), suavizada.
// Só reage a rato (pointerType 'mouse'): no toque fica parado no centro.
export function usePointerParallax(enabled) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.6 })
  const my = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.6 })

  useEffect(() => {
    if (!enabled) return
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      rawX.set((e.clientX / window.innerWidth) * 2 - 1)
      rawY.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled, rawX, rawY])

  return { mx, my }
}
