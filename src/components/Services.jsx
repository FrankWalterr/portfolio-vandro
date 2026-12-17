import { motion } from 'framer-motion'
import { ArrowRight, Clapperboard, Database, Monitor, PenTool } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp } from '../utils/motion'
import { SERVICES, SERVICES_INTRO } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useGlowHandlers } from '../hooks/useGlowHandlers'

const ICONS = {
  uxui: PenTool,
  web: Monitor,
  api: Database,
  media: Clapperboard,
}

function ServiceCard({ service, delay, reduced }) {
  const Icon = ICONS[service.id]
  const { onMouseMove, onMouseLeave } = useGlowHandlers()

  return (
    <motion.li
      {...fadeUp(reduced, delay)}
      whileHover={reduced ? {} : { y: -6 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="glow-card group flex flex-col p-5"
    >
      <div className="relative z-[1] flex h-full flex-col">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-flow/25 bg-gradient-to-br from-flow/25 to-flow/5 text-flow transition-shadow duration-300 group-hover:shadow-glow-sm">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-base font-semibold text-mist xl:text-[1.05rem]">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-muted">{service.text}</p>
        <a
          href="#projetos"
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-md text-sm font-medium text-mist transition-colors hover:text-flow"
          aria-label={`Ver projetos de ${service.title}`}
        >
          Ver projetos
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.li>
  )
}

export default function Services() {
  const reduced = useReducedMotion()

  return (
    <section
      id="servicos"
      className="section-padding border-t border-deep-border/50"
      aria-labelledby="services-heading"
    >
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3.6fr)] lg:gap-12">
          <SectionHeading
            id="services-heading"
            label={SERVICES_INTRO.label}
            title={SERVICES_INTRO.title}
            description={SERVICES_INTRO.description}
            className="!mb-0"
          />

          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" role="list">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} delay={i * 0.08} reduced={reduced} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
