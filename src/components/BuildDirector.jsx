import { useEffect, useRef, useState } from 'react'
import { RotateCcw, FastForward } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/*
  Montagem ao vivo: cada secção começa em esboço (caixas azuis com as medidas)
  e uma equipa de agentes monta-a bloco a bloco quando entra no ecrã.

  Tudo é feito numa camada fixa por cima da página, sem tocar no markup
  das secções: os blocos são encontrados pelo seletor abaixo (ou marcados
  com data-build; data-build="type" escreve o texto letra a letra).
  Com movimento reduzido não corre e a página aparece já montada.
*/

const BLOCKS = '[data-build], h2, .glow-card, .card-surface, footer .grid > *'
const SECTIONS = 'main > section, body footer'

const AGENTS = [
  { name: 'Layout', color: '#2C86C2' },
  { name: 'Tipo', color: '#E8582A' },
  { name: 'Cor', color: '#6D4AE8' },
  { name: 'Media', color: '#D9901C' },
  { name: 'Motion', color: '#1E1C1A' },
]

const TRAVEL_MS = 380
const BUILD_MS = 520
const TYPE_MS = 700

function isTypeBlock(el) {
  return el.dataset.build === 'type' || el.tagName === 'H2'
}

function createEngine(onChange) {
  const layer = document.createElement('div')
  layer.className = 'build-layer'
  layer.setAttribute('aria-hidden', 'true')
  document.body.appendChild(layer)

  // Blocos por secção, só os de fora (um cartão conta como um bloco)
  const sections = [...document.querySelectorAll(SECTIONS)].map((sec) => {
    const found = [...sec.querySelectorAll(BLOCKS)]
    const outer = found.filter((el) => {
      const parent = el.parentElement?.closest(BLOCKS)
      return !parent || !sec.contains(parent)
    })
    return { el: sec, started: false, blocks: [] , outer }
  })

  const blocks = []
  for (const sec of sections) {
    for (const el of sec.outer) {
      const r = el.getBoundingClientRect()
      if (r.width < 4 || r.height < 4) continue
      const block = { el, sec, type: isTypeBlock(el), state: 'built', box: null, anim: null }
      sec.blocks.push(block)
      blocks.push(block)
    }
  }

  const agents = AGENTS.map((a) => {
    const cursor = document.createElement('div')
    cursor.className = 'build-cursor'
    cursor.style.setProperty('--agent', a.color)
    cursor.innerHTML =
      '<svg width="16" height="18" viewBox="0 0 16 18"><path d="M1 1l13 7-6 1.5L5 16z" fill="var(--agent)" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>' +
      `<span>${a.name}</span>`
    layer.appendChild(cursor)
    return { ...a, cursor, block: null, x: window.innerWidth / 2, y: window.innerHeight + 40, seen: false, idleSince: 0 }
  })

  const queue = []
  let busyMs = 0
  let lastFrame = performance.now()
  let raf = 0
  let destroyed = false
  const timers = new Set()

  const later = (fn, ms) => {
    const t = setTimeout(() => {
      timers.delete(t)
      if (!destroyed) fn()
    }, ms)
    timers.add(t)
  }

  function report() {
    const built = blocks.filter((b) => b.state === 'built').length
    const running = agents.some((a) => a.block) || queue.length > 0
    onChange({ total: blocks.length, built, running, seconds: busyMs / 1000 })
  }

  function makeBox(block) {
    const box = document.createElement('div')
    box.className = block.type ? 'build-box is-type' : 'build-box'
    const size = document.createElement('span')
    size.className = 'build-size'
    box.appendChild(size)
    layer.appendChild(box)
    block.box = box
    block.size = size
    block.sizeText = ''
  }

  function setPending(block) {
    block.anim?.cancel()
    block.state = 'pending'
    if (!block.box) makeBox(block)
    block.box.className = block.type ? 'build-box is-type' : 'build-box'
    if (block.type) block.el.style.clipPath = 'inset(0 100% 0 0)'
  }

  function finish(block) {
    block.anim?.cancel()
    block.anim = null
    block.state = 'built'
    if (block.type) block.el.style.clipPath = ''
    const box = block.box
    block.box = null
    if (box) {
      box.classList.add('is-built')
      later(() => box.remove(), 450)
    }
  }

  function build(agent, block) {
    agent.block = block
    block.state = 'claimed'
    later(() => {
      if (block.state !== 'claimed') return release(agent)
      block.state = 'building'
      block.box?.classList.add('is-building')
      if (block.type && block.el.animate) {
        block.anim = block.el.animate(
          [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }],
          { duration: TYPE_MS, easing: 'steps(16, end)', fill: 'forwards' },
        )
      }
      later(() => {
        if (block.state === 'building') finish(block)
        release(agent)
      }, block.type ? TYPE_MS : BUILD_MS)
    }, TRAVEL_MS)
  }

  function release(agent) {
    agent.block = null
    agent.idleSince = performance.now()
    dispatch()
    report()
  }

  function dispatch() {
    for (const agent of agents) {
      if (agent.block) continue
      const next = queue.shift()
      if (!next) break
      if (next.state !== 'pending') continue
      build(agent, next)
    }
  }

  function startSection(sec) {
    if (sec.started) return
    sec.started = true
    for (const b of sec.blocks) if (b.state === 'pending') queue.push(b)
    dispatch()
    report()
  }

  // Tudo em esboço até a secção entrar no ecrã
  for (const b of blocks) setPending(b)

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const sec = sections.find((s) => s.el === entry.target)
        if (sec) startSection(sec)
      }
    },
    { rootMargin: '0px 0px -22% 0px' },
  )
  for (const sec of sections) io.observe(sec.el)

  function frame(now) {
    const dt = Math.min(now - lastFrame, 100)
    lastFrame = now
    if (agents.some((a) => a.block)) busyMs += dt

    const vh = window.innerHeight
    for (const b of blocks) {
      if (!b.box) continue
      const r = b.el.getBoundingClientRect()
      const off = r.bottom < -40 || r.top > vh + 40
      b.box.style.display = off ? 'none' : ''
      if (off) continue
      b.box.style.transform = `translate(${r.left}px, ${r.top}px)`
      b.box.style.width = `${r.width}px`
      b.box.style.height = `${r.height}px`
      const text = `${Math.round(r.width)} × ${Math.round(r.height)}`
      if (text !== b.sizeText) {
        b.size.textContent = text
        b.sizeText = text
      }
    }

    for (const a of agents) {
      let tx
      let ty
      if (a.block) {
        const r = a.block.el.getBoundingClientRect()
        tx = r.left + Math.min(r.width * 0.72, r.width - 18)
        ty = r.top + Math.min(r.height * 0.62, 70)
        a.seen = true
      }
      const resting = !a.block && now - a.idleSince > 900
      if (tx !== undefined) {
        a.x += (tx - a.x) * 0.16
        a.y += (ty - a.y) * 0.16
      }
      a.cursor.style.transform = `translate(${a.x}px, ${a.y}px)`
      a.cursor.style.opacity = a.seen && !resting ? '1' : '0'
    }

    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
  report()

  return {
    skip() {
      queue.length = 0
      for (const sec of sections) sec.started = true
      for (const b of blocks) if (b.state !== 'built') finish(b)
      for (const a of agents) {
        a.block = null
        a.idleSince = 0
      }
      report()
    },
    // Volta a montar a secção que está no meio do ecrã
    replay() {
      const mid = window.innerHeight / 2
      const sec =
        sections.find((s) => {
          const r = s.el.getBoundingClientRect()
          return r.top <= mid && r.bottom >= mid && s.blocks.length
        }) || sections.find((s) => s.blocks.length)
      if (!sec) return
      for (const b of sec.blocks) {
        if (b.state === 'building' || b.state === 'claimed') continue
        setPending(b)
        queue.push(b)
      }
      sec.started = true
      dispatch()
      report()
    },
    destroy() {
      destroyed = true
      cancelAnimationFrame(raf)
      io.disconnect()
      timers.forEach(clearTimeout)
      for (const b of blocks) {
        b.anim?.cancel()
        if (b.type) b.el.style.clipPath = ''
      }
      layer.remove()
    },
  }
}

export default function BuildDirector() {
  const reduced = useReducedMotion()
  const engine = useRef(null)
  const [hud, setHud] = useState(null)

  useEffect(() => {
    if (reduced) return undefined
    engine.current = createEngine(setHud)
    return () => {
      engine.current?.destroy()
      engine.current = null
      setHud(null)
    }
  }, [reduced])

  if (!hud || !hud.total) return null

  const done = hud.built === hud.total
  const pct = Math.round((hud.built / hud.total) * 100)
  const seconds = hud.seconds.toLocaleString('pt-PT', { maximumFractionDigits: 1, minimumFractionDigits: 1 })

  return (
    <div className="build-hud" role="region" aria-label="Montagem da página">
      <div className="flex items-center gap-1" aria-hidden="true">
        {AGENTS.map((a) => (
          <span
            key={a.name}
            className={`h-2 w-2 rounded-full ${hud.running ? 'animate-pulse' : ''}`}
            style={{ background: a.color }}
          />
        ))}
      </div>

      <p className="whitespace-nowrap">
        {done ? (
          <>
            Montado por {AGENTS.length} agentes em {seconds} s
          </>
        ) : (
          <>
            {AGENTS.length} agentes · {hud.built}/{hud.total} camadas
          </>
        )}
      </p>

      {!done && (
        <div className="hidden h-1 w-16 overflow-hidden rounded-full bg-deep/20 sm:block" aria-hidden="true">
          <div className="h-full rounded-full bg-fita transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </div>
      )}

      {!done && (
        <button type="button" onClick={() => engine.current?.skip()} className="build-hud-btn">
          <FastForward size={13} aria-hidden="true" />
          <span className="max-sm:sr-only">Saltar</span>
        </button>
      )}
      <button type="button" onClick={() => engine.current?.replay()} className="build-hud-btn">
        <RotateCcw size={13} aria-hidden="true" />
        <span className="max-sm:sr-only">Repetir</span>
      </button>
    </div>
  )
}
