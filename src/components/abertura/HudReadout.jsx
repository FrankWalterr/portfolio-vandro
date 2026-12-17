import { useEffect, useState } from 'react'
import { animate } from 'framer-motion'

const pad = (n) => String(n).padStart(2, '0')
const toClock = (minutes) => `${pad(Math.floor(minutes / 60) % 24)}:${pad(Math.floor(minutes) % 60)}`

function nowMinutes(timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t) => Number(parts.find((p) => p.type === t)?.value ?? 0)
  return get('hour') * 60 + get('minute')
}

// Número que conta de `from` até `to` quando `start` fica true (ou aparece já no fim).
function useCount(to, start, { from = 0, duration = 2.2, delay = 0, instant = false } = {}) {
  const [value, setValue] = useState(instant ? to : from)
  useEffect(() => {
    if (instant || !start) return
    const controls = animate(from, to, { duration, delay, ease: [0.16, 1, 0.3, 1], onUpdate: setValue })
    return () => controls.stop()
  }, [to, start, from, duration, delay, instant])
  return instant ? to : value
}

// HUD em mono: hora local de Moçambique (conta até à hora real e depois anda
// sozinha) e números do portfólio a contar de zero.
export default function HudReadout({ hero, projects, technologies, start, reduced, delay = 0 }) {
  const [initial] = useState(() => nowMinutes(hero.timeZone))
  const [now, setNow] = useState(initial)
  const [live, setLive] = useState(false)

  const counted = useCount(initial, start, { from: initial - 300, duration: 2.6, delay, instant: reduced })
  const nProjects = useCount(projects, start, { delay, instant: reduced })
  const nTech = useCount(technologies, start, { delay: delay + 0.15, instant: reduced })

  useEffect(() => {
    const id = setInterval(() => setNow(nowMinutes(hero.timeZone)), 15000)
    return () => clearInterval(id)
  }, [hero.timeZone])

  useEffect(() => {
    if (!start) return
    const t = setTimeout(() => setLive(true), (delay + 2.7) * 1000)
    return () => clearTimeout(t)
  }, [start, delay])

  const clock = live || reduced ? now : counted

  return (
    <>
      <div className="text-left">
        <p>
          <span className="tabular-nums">{toClock(clock)}</span> · {hero.place} · CAT
        </p>
        <p className="mt-1 text-flow">{hero.status}</p>
      </div>
      <div className="text-right">
        <p>
          Projetos: <span className="tabular-nums">{Math.round(nProjects)}</span>
        </p>
        <p className="mt-1">
          Tecnologias: <span className="tabular-nums">{Math.round(nTech)}</span>
        </p>
      </div>
    </>
  )
}
