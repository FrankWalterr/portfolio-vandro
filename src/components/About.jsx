import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, FolderKanban, Cpu, GraduationCap, Shapes } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp } from '../utils/motion'
import { ABOUT, ABOUT_PARAGRAPHS, PROFILE, STATS } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useGlowHandlers } from '../hooks/useGlowHandlers'

const STAT_ICONS = {
  projetos: FolderKanban,
  tecnologias: Cpu,
  anos: GraduationCap,
  areas: Shapes,
}

// Sem foto (ou se falhar a carregar), mostra o monograma
function Portrait() {
  const [failed, setFailed] = useState(false)
  const years = STATS.find((s) => s.id === 'anos')

  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
      <div
        className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_40%,rgba(242,169,59,0.35),transparent_65%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-deep-border bg-gradient-to-b from-deep-card to-deep-raised">
        {PROFILE.photo && !failed ? (
          <img
            src={PROFILE.photo}
            alt={PROFILE.photoAlt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
            <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-60" />
            <span className="relative font-display text-[7rem] font-bold leading-none text-flow/25">VC</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-deep/80 to-transparent" />
      </div>

      {years && (
        <div className="absolute -right-2 bottom-8 rounded-2xl border border-deep-border bg-deep-card/90 px-5 py-4 backdrop-blur-md sm:-right-5">
          <p className="font-display text-3xl font-semibold text-mist">
            {years.value}
            {years.suffix}
          </p>
          <p className="mt-1 text-xs leading-snug text-mist-muted">
            Anos de
            <br />
            formação em TI
          </p>
        </div>
      )}
    </div>
  )
}

function StatCard({ stat, delay, reduced }) {
  const Icon = STAT_ICONS[stat.id]
  const { onMouseMove, onMouseLeave } = useGlowHandlers()

  return (
    <motion.li
      {...fadeUp(reduced, delay)}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="glow-card flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
    >
      <span className="relative z-[1] flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-flow/20 bg-flow/10 text-flow">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div className="relative z-[1]">
        <p className="font-display text-2xl font-semibold text-mist">
          {stat.value}
          {stat.suffix}
        </p>
        <p className="text-xs text-mist-muted">{stat.label}</p>
      </div>
    </motion.li>
  )
}

export default function About() {
  const reduced = useReducedMotion()

  return (
    <section
      id="sobre"
      // Sobe por cima da abertura enquanto ela ainda está fixa: sem ecrã vazio pelo meio
      className={`section-padding relative z-10 bg-deep ${reduced ? '' : '-mt-[60svh] !pt-12 md:!pt-16'}`}
      aria-labelledby="about-heading"
    >
      {!reduced && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-full h-[25svh] bg-gradient-to-t from-deep to-transparent"
          aria-hidden="true"
        />
      )}
      <div className="section-container">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="about-heading" label={ABOUT.label} title={ABOUT.title} className="!mb-8" />

            <div className="space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <motion.p
                  key={i}
                  data-build
                  {...fadeUp(reduced, i * 0.1)}
                  className="text-base leading-relaxed text-mist-muted"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.p
              {...fadeUp(reduced, 0.3)}
              data-build
              className="mt-8 w-fit font-script text-4xl text-flow"
              aria-hidden="true"
            >
              {PROFILE.signature}
            </motion.p>

            <motion.div {...fadeUp(reduced, 0.4)} data-build className="mt-8 flex w-fit flex-wrap gap-3">
              <a href="#projetos" className="btn-primary">
                Ver projetos
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              {PROFILE.cv && (
                <a href={PROFILE.cv} download className="btn-secondary">
                  Descarregar CV
                  <Download size={16} aria-hidden="true" />
                </a>
              )}
            </motion.div>
          </div>

          <motion.div {...fadeUp(reduced, 0.15)} data-build className="lg:col-span-5">
            <Portrait />
          </motion.div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" role="list">
          {STATS.map((stat, i) => (
            <StatCard key={stat.id} stat={stat} delay={i * 0.08} reduced={reduced} />
          ))}
        </ul>
      </div>
    </section>
  )
}
