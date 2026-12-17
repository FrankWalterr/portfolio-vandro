import { useState } from 'react'

function makeNoiseTile(size = 180) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const img = ctx.createImageData(size, size)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v
    img.data[i + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

// Um só grão de filme por cima da cena: ladrilho de ruído gerado em canvas
// (180 px, mostrado a 160), em soft-light, a saltar de posição (CSS: .film-grain).
export default function FilmGrain() {
  const [tile] = useState(makeNoiseTile)
  return (
    <div
      className="film-grain pointer-events-none absolute inset-0 z-40"
      style={{ backgroundImage: `url(${tile})` }}
      aria-hidden="true"
    />
  )
}
