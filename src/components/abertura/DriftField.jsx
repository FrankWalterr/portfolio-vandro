import { CodePanel, Chip } from './CodePanel'

// Peças de uma camada (painéis de código ou etiquetas) a derivar para a direita em
// loop (CSS: .drift em index.css). Cada ecrã tem a sua composição.
function DriftItem({ item, duration, blur }) {
  return (
    <div
      className="drift absolute left-0"
      style={{
        top: `${item.y}%`,
        opacity: item.op ?? 1,
        animationDuration: `${duration}s`,
        animationDelay: `${-item.x * duration}s`,
        filter: blur ? `blur(${blur}px)` : undefined,
        '--x': item.x, // posição fixa quando o movimento está reduzido
      }}
    >
      {item.snippet ? <CodePanel id={item.snippet} width={item.w} /> : <Chip label={item.chip} />}
    </div>
  )
}

export default function DriftField({ set, duration, blur = 0 }) {
  return (
    <>
      <div className="absolute inset-0 hidden md:block">
        {set.desktop.map((item, i) => (
          <DriftItem key={i} item={item} duration={duration} blur={blur} />
        ))}
      </div>
      <div className="absolute inset-0 md:hidden">
        {set.mobile.map((item, i) => (
          <DriftItem key={i} item={item} duration={duration} blur={blur} />
        ))}
      </div>
    </>
  )
}
