import { SNIPPETS } from '../../data/heroScene'

// Realce mínimo: strings e números em âmbar, palavras-chave e anotações em teal,
// prompt e confirmações em verde-água, o resto em névoa.
const TOKEN =
  /("[^"]*"|@\w+|\$|✓|\b(?:public|return|async|await|def|SELECT|FROM|GROUP|BY|AS|COUNT)\b|\b\d+(?:\.\d+)?s?\b)/g

function highlight(line) {
  return line.split(TOKEN).map((part, i) => {
    if (!part) return null
    let cls = ''
    if (part.startsWith('"') || /^\d/.test(part)) cls = 'text-signal'
    else if (part === '$' || part === '✓') cls = 'text-flow'
    else if (i % 2 === 1) cls = 'text-flow'
    return (
      <span key={i} className={cls}>
        {part}
      </span>
    )
  })
}

// Painel de código translúcido. O tamanho da letra segue a largura do painel (vw),
// por isso a composição é a mesma em qualquer ecrã.
export function CodePanel({ id, width, style, className = '' }) {
  const s = SNIPPETS[id]
  return (
    <div
      className={`overflow-hidden rounded-xl border border-flow/20 bg-deep-card/70 shadow-[0_0_40px_rgba(143,114,255,0.08)] ${className}`}
      style={{ width: `${width}vw`, fontSize: `${width * 0.046}vw`, ...style }}
    >
      <div className="flex items-center gap-[0.5em] border-b border-deep-border/80 px-[1em] py-[0.6em]">
        <span className="h-[0.6em] w-[0.6em] rounded-full bg-[#F87171]/70" />
        <span className="h-[0.6em] w-[0.6em] rounded-full bg-signal/70" />
        <span className="h-[0.6em] w-[0.6em] rounded-full bg-flow/70" />
        <span className="ml-[0.6em] font-mono text-[0.8em] text-mist-faint">{s.file}</span>
      </div>
      <pre className="whitespace-pre px-[1em] py-[0.8em] font-mono leading-[1.6] text-mist/85">
        {s.code.map((line, i) => (
          <div key={i}>{highlight(line)}</div>
        ))}
      </pre>
    </div>
  )
}

export function Chip({ label }) {
  return (
    <span className="inline-flex whitespace-nowrap rounded-md border border-flow/25 bg-deep-raised/60 px-2.5 py-1 font-mono text-[11px] text-flow/90 md:text-xs">
      {label}
    </span>
  )
}
