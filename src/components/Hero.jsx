import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Layer from './abertura/Layer'
import DriftField from './abertura/DriftField'
import { CodePanel } from './abertura/CodePanel'
import FilmGrain from './abertura/FilmGrain'
import HudReadout from './abertura/HudReadout'
import SunMark from './abertura/SunMark'
import { HERO, PROJECTS, DEV_STACK } from '../data/content'
import { LAYERS, PANELS, WALL } from '../data/heroScene'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { usePointerParallax } from '../hooks/usePointerParallax'
import { useSceneReady } from '../hooks/useSceneReady'

const EASE = [0.22, 1, 0.36, 1]
const TECH_COUNT = new Set(Object.values(DEV_STACK).flat()).size
const NO_IMAGES = []

// Fundo de papel: luz quente no alto, kraft no horizonte onde a grelha nasce
const SKY = {
  background: [
    'radial-gradient(circle at 86% 6%, rgba(232,88,42,0.10), transparent 34%)',
    'radial-gradient(ellipse 70% 16% at 50% 60%, rgba(44,134,194,0.16), transparent 70%)',
    'radial-gradient(ellipse 40% 10% at 50% 60%, rgba(242,169,59,0.18), transparent 70%)',
    'linear-gradient(to bottom, #F6F3EE 0%, #F1EEE8 34%, #E9E1D2 54%, #DCCBAE 60%, #F1EEE8 100%)',
  ].join(','),
}
// Pontos de tinta e laranja, como marcas num papel
const STARS = {
  backgroundImage: [
    'radial-gradient(1px 1px at 20px 30px, rgba(30,28,26,0.35), transparent)',
    'radial-gradient(1px 1px at 130px 80px, rgba(30,28,26,0.25), transparent)',
    'radial-gradient(1.5px 1.5px at 60px 150px, rgba(30,28,26,0.3), transparent)',
    'radial-gradient(1px 1px at 190px 190px, rgba(232,88,42,0.5), transparent)',
  ].join(','),
  backgroundSize: '220px 220px',
  maskImage: 'linear-gradient(to bottom, black 0%, transparent 55%)',
  WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 55%)',
}
// Papel claro parado atrás do texto, para o ler sobre a cena
const SHADE = {
  background: [
    'radial-gradient(ellipse 55% 34% at 24% 86%, rgba(241,238,232,0.85), transparent 72%)',
    'radial-gradient(ellipse 38% 30% at 80% 84%, rgba(241,238,232,0.75), transparent 72%)',
    'linear-gradient(to top, rgba(241,238,232,0.8), transparent 40%)',
  ].join(','),
}

function MaskLine({ children, delay, ready, reduced, className = '' }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={reduced ? false : { y: '105%' }}
        animate={ready || reduced ? { y: 0 } : undefined}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const ready = useSceneReady(NO_IMAGES)
  const { mx, my } = usePointerParallax(!reduced)

  // Progresso da saída (0 a 1) durante o ecrã extra em que o palco fica preso
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35 })

  const uiOpacity = useTransform(progress, [0, 0.3], [1, 0])
  const uiY = useTransform(progress, (p) => -Math.min(p / 0.3, 1) * 120)
  const hudOpacity = useTransform(progress, [0, 0.22], [1, 0])
  const veil = useTransform(progress, [0.45, 0.9], [0, 0.7])

  const layer = { progress, mx, my, ready, reduced }
  // Nome em duas linhas (uma por palavra); as letras entram em sequência contínua
  const words = HERO.name.split(' ').map((word, w, all) => ({
    word,
    start: all.slice(0, w).reduce((n, prev) => n + prev.length, 0),
  }))
  const nameEnd = 1.2 + HERO.name.replace(/ /g, '').length * 0.05

  return (
    <section
      id="hero"
      ref={ref}
      className={`relative ${reduced ? 'h-[100svh]' : 'h-[200svh]'}`}
      aria-labelledby="hero-title"
    >
      <h1 id="hero-title" className="sr-only">
        {HERO.title}
      </h1>

      <div className="sticky top-0 h-[100svh] overflow-hidden bg-deep">
        {/* 1. Céu */}
        <Layer {...layer} {...LAYERS.sky} enter={{ delay: 0, y: 0, duration: 1.6 }} className="-bottom-[20%]">
          <div className="absolute inset-0" style={SKY} />
          <div className="absolute inset-0 opacity-70" style={STARS} />
        </Layer>

        {/* 2. Etiquetas técnicas ao longe */}
        <Layer {...layer} {...LAYERS.far} enter={{ delay: 0.25, y: 50 }}>
          <DriftField set={PANELS.far} duration={LAYERS.far.duration} blur={1} />
        </Layer>

        {/* 3. Horizonte: grelha em perspectiva a avançar e painéis ao fundo */}
        <Layer {...layer} {...LAYERS.horizon} enter={{ delay: 0.4, y: 70 }}>
          <div className="absolute -inset-x-1/2 top-[60%] h-[95svh] origin-top [transform:perspective(700px)_rotateX(68deg)]">
            <div className="tech-grid absolute inset-0" />
          </div>
          <div className="absolute inset-x-0 top-[60%] h-px bg-gradient-to-r from-transparent via-flow/70 to-transparent" />
          <div className="absolute inset-x-[15%] top-[calc(60%-3rem)] h-24 rounded-[50%] bg-flow/10 blur-3xl" />
          <DriftField set={PANELS.horizon} duration={LAYERS.horizon.duration} blur={0.8} />
        </Layer>

        {/* 4. A foto recortada: por cima do código, por trás do nome e do texto */}
        <Layer {...layer} {...LAYERS.graph} enter={{ delay: 0.6, y: 110, duration: 1.6 }}>
          <div
            data-build
            className="absolute bottom-[40svh] left-1/2 h-[44svh] -translate-x-1/2 md:bottom-[44svh] md:h-[40svh] lg:bottom-0 lg:left-[55%] lg:h-[82svh]"
          >
            <div className="absolute inset-x-[12%] bottom-[6%] top-[30%] rounded-full bg-fita/25 blur-3xl" />
            <img
              src={HERO.photo}
              alt=""
              draggable="false"
              className="relative h-full w-auto max-w-none select-none [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
            />
          </div>
        </Layer>

        {/* 5. Painéis de código à frente, com uma faixa escura no pé */}
        <Layer {...layer} {...LAYERS.front} enter={{ delay: 0.85, y: 120 }}>
          <DriftField set={PANELS.front} duration={LAYERS.front.duration} />
          <div
            className="absolute -inset-x-[10%] top-[82%] h-[160svh]"
            style={{ background: `linear-gradient(to bottom, rgba(241,238,232,0) 0%, rgba(241,238,232,0.9) 22%, rgb(241,238,232) 45%)` }}
          />
        </Layer>

        {/* 6. Sombra atrás do texto (parada, do tamanho do palco) */}
        <div className="pointer-events-none absolute inset-0" style={SHADE} aria-hidden="true" />

        {/* 7. O muro: painéis de código enormes que sobem de baixo e fecham o ecrã */}
        {!reduced && (
          <Layer {...layer} depth={1.2} exit={1.7}>
            <div className="absolute inset-x-0 top-full h-[170svh]">
              {WALL.map((c, i) => (
                <CodePanel
                  key={i}
                  id={c.snippet}
                  width={c.w}
                  className="absolute"
                  style={{ left: `${c.left}vw`, top: `${c.top}%`, filter: 'blur(8px)' }}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 top-[45%] bg-gradient-to-b from-transparent to-deep" />
            </div>
          </Layer>
        )}

        {/* 8. HUD */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[4.75rem] z-30 md:top-24"
          style={reduced ? undefined : { opacity: hudOpacity }}
        >
          <motion.div
            className="section-container flex justify-between gap-4 font-mono text-[11px] leading-snug text-mist/85 [text-shadow:0_1px_8px_rgba(241,238,232,0.9)] md:text-[13px]"
            initial={reduced ? false : { opacity: 0 }}
            animate={ready || reduced ? { opacity: 1 } : undefined}
            transition={{ duration: 0.8, delay: 1.9 }}
          >
            <HudReadout
              hero={HERO}
              projects={PROJECTS.length}
              technologies={TECH_COUNT}
              start={ready}
              reduced={reduced}
              delay={2}
            />
          </motion.div>
        </motion.div>

        {/* 9. Nome, parágrafo e botão */}
        <motion.div
          className="absolute inset-x-0 bottom-0 z-30"
          style={reduced ? undefined : { opacity: uiOpacity, y: uiY }}
        >
          <div className="section-container pb-[7svh] md:pb-[9svh]">
            <motion.p
              data-build="type"
              className="mb-3 w-fit font-mono text-[11px] uppercase tracking-[0.1em] text-mist-muted md:text-xs md:tracking-[0.18em]"
              initial={reduced ? false : { opacity: 0 }}
              animate={ready || reduced ? { opacity: 1 } : undefined}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              {HERO.kicker}
            </motion.p>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <p
                data-build
                className="whitespace-nowrap font-display text-[19vw] font-bold leading-[0.84] tracking-[-0.05em] text-mist md:text-[min(15vw,15svh)] lg:text-[min(10vw,16svh)]"
                aria-hidden="true"
              >
                {words.map(({ word, start }, w) => (
                  <span key={word} className="block">
                    {word.split('').map((ch, i) => (
                      <span key={i} className="inline-block overflow-hidden pb-[0.04em] align-bottom">
                        <motion.span
                          className="inline-block"
                          initial={reduced ? false : { y: '110%' }}
                          animate={ready || reduced ? { y: 0 } : undefined}
                          transition={{ duration: 0.9, delay: 1.2 + (start + i) * 0.05, ease: EASE }}
                        >
                          {ch}
                        </motion.span>
                      </span>
                    ))}
                    {w === words.length - 1 && (
                      <span className="text-flow">
                        <SunMark ready={ready} reduced={reduced} delay={nameEnd} />
                      </span>
                    )}
                  </span>
                ))}
              </p>

              <div className="lg:w-[21rem] lg:shrink-0 lg:pb-[2vw]">
                <p data-build className="text-[15px] leading-relaxed text-mist/90 lg:text-[15px] [text-shadow:0_1px_12px_rgba(241,238,232,0.9)] md:text-base">
                  {HERO.lines.map((line, i) => (
                    <MaskLine key={line} delay={nameEnd + 0.15 + i * 0.1} ready={ready} reduced={reduced} className="sm:whitespace-nowrap">
                      {line}
                    </MaskLine>
                  ))}
                </p>
                <motion.div
                  data-build
                  className="mt-5 w-fit"
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={ready || reduced ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.7, delay: nameEnd + 0.6, ease: EASE }}
                >
                  <a
                    href={HERO.cta.href}
                    className="group inline-flex h-[50px] items-center gap-3 whitespace-nowrap rounded-full bg-flow pl-6 pr-[6px] text-sm font-medium text-white shadow-[0_8px_30px_rgba(232,88,42,0.3)] transition-colors md:h-[52px] [@media(hover:hover)]:hover:bg-flow-deep"
                  >
                    {HERO.cta.label}
                    <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white text-flow-deep">
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 [@media(hover:hover)]:group-hover:-rotate-45"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </motion.div>
              </div>
            </div>
          </div>

          <motion.p
            className="absolute inset-x-0 bottom-20 hidden text-center font-mono text-xs text-mist-muted md:block lg:bottom-3 lg:left-auto lg:right-8 lg:text-right"
            initial={reduced ? false : { opacity: 0 }}
            animate={ready || reduced ? { opacity: 1 } : undefined}
            transition={{ duration: 0.8, delay: nameEnd + 1 }}
            aria-hidden="true"
          >
            {HERO.hint}
          </motion.p>
        </motion.div>

        {/* Véu: a câmara atravessa o código e o ecrã fecha na cor do site */}
        {!reduced && (
          <motion.div className="pointer-events-none absolute inset-0 z-30 bg-deep" style={{ opacity: veil }} aria-hidden="true" />
        )}

        <FilmGrain />
      </div>
    </section>
  )
}
