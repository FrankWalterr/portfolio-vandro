import { useEffect, useState } from 'react'

// Fica true quando as imagens e as fontes estão prontas (no máximo `timeout` ms),
// para a entrada não começar com nuvens a meio de carregar.
export function useSceneReady(sources, timeout = 3000) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const images = sources.map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image()
          img.onload = img.onerror = resolve
          img.src = src
        }),
    )
    const fonts = document.fonts?.ready ?? Promise.resolve()
    const limit = new Promise((resolve) => setTimeout(resolve, timeout))

    Promise.race([Promise.all([...images, fonts]), limit]).then(() => {
      if (!cancelled) setReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [sources, timeout])

  return ready
}
