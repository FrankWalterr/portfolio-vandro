import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Clapperboard, Code2, ExternalLink, Github } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp } from '../utils/motion'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useGlowHandlers } from '../hooks/useGlowHandlers'

const ACCENT = {
  software: {
    badge: 'bg-flow/10 text-flow',
    icon: Code2,
    hover: 'group-hover:text-flow',
    gradient: 'from-flow/30 via-deep-raised to-deep-raised',
    bar: 'bg-flow',
  },
  audiovisual: {
    badge: 'bg-signal/10 text-signal',
    icon: Clapperboard,
    hover: 'group-hover:text-signal',
    gradient: 'from-signal/25 via-deep-raised to-deep-raised',
    bar: 'bg-signal',
  },
}

function ProjectImagePlaceholder({ domain, categoryId }) {
  const accent = ACCENT[categoryId]
  const Icon = accent.icon

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden" aria-hidden="true">
      <div className={`absolute inset-0 bg-gradient-to-br transition-transform duration-700 group-hover:scale-110 ${accent.gradient}`} />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(44,134,194,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(44,134,194,0.14)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(circle_at_50%_50%,black,transparent_75%)]" />
      <div className={`relative flex flex-col items-center gap-2 text-mist-faint transition-all duration-300 group-hover:scale-110 ${accent.hover}`}>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-mist/10 bg-deep/40 backdrop-blur-sm">
          <Icon size={22} strokeWidth={1.5} />
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">{domain}</span>
      </div>
    </div>
  )
}

// Clipe curto, sem som e em loop no lugar da imagem: só corre quando o cartão
// está no ecrã e, com movimento reduzido, fica parado no poster
function ProjectClip({ project }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return undefined
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    io.observe(video)
    return () => io.disconnect()
  }, [reduced])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload={reduced ? 'none' : 'metadata'}
      poster={project.image}
      aria-label={project.imageAlt}
      className="h-full w-full object-cover"
    >
      <source src={project.video} type="video/mp4" />
    </video>
  )
}

function ProjectMedia({ project }) {
  const [failed, setFailed] = useState(false)

  if (project.video) return <ProjectClip project={project} />

  if (!project.image || failed) {
    return <ProjectImagePlaceholder domain={project.domain} categoryId={project.category} />
  }

  return (
    <div className="relative h-full w-full">
      <img
        src={project.image}
        alt={project.imageAlt || `Captura de ecrã de ${project.name}`}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
  )
}

function ProjectLinks({ project }) {
  if (!project.repo && !project.demo) return null

  const linkClass =
    'inline-flex items-center gap-1.5 rounded-md text-xs font-semibold text-mist-muted transition-colors hover:text-flow sm:text-sm'

  return (
    <div className="mt-4 flex flex-wrap gap-4 border-t border-deep-border/60 pt-4">
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
          aria-label={`Código de ${project.name} no GitHub (abre numa nova janela)`}
        >
          <Github size={14} aria-hidden="true" />
          Código
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
          aria-label={`${project.category === 'software' ? 'Demo' : 'Trabalho'} de ${project.name} (abre numa nova janela)`}
        >
          <ExternalLink size={14} aria-hidden="true" />
          {project.category === 'software' ? 'Demo' : 'Ver trabalho'}
        </a>
      )}
    </div>
  )
}

function ProjectCard({ project, index, number, featured, reduced }) {
  const { onMouseMove, onMouseLeave } = useGlowHandlers()
  const accent = ACCENT[project.category]

  return (
    <motion.article
      initial={reduced ? {} : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduced ? {} : { y: -8 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="glow-card group flex h-full flex-col p-3"
    >
      <div
        className={`relative z-[1] overflow-hidden rounded-xl border border-deep-border/70 bg-deep-raised ${
          featured ? 'aspect-[4/3] lg:aspect-[16/7]' : 'aspect-[4/3]'
        }`}
      >
        <ProjectMedia project={project} />
        <span className="absolute left-3 top-3 rounded-md border border-mist/10 bg-deep/70 px-2 py-0.5 font-mono text-[11px] text-mist backdrop-blur-sm">
          {String(number).padStart(2, '0')}
        </span>
      </div>

      <div className="relative z-[1] flex flex-1 flex-col px-2 pb-2 pt-4">
        <h3 className={`font-display text-base font-semibold leading-snug text-mist transition-colors duration-300 ${accent.hover}`}>
          {project.name}
        </h3>
        <p className="mt-1 text-xs text-mist-faint">
          {project.category === 'software' ? 'Software' : 'Audiovisual'} · {project.domain}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-mist-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" role="list" aria-label="Tecnologias">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <span className="chip text-[10px] transition-colors duration-300 group-hover:border-flow/30 group-hover:text-mist">
                {tech}
              </span>
            </li>
          ))}
        </ul>

        <ProjectLinks project={project} />
      </div>
    </motion.article>
  )
}

function ProjectGroup({ category, projects, startDelay, reduced, isFirst, startIndex }) {
  const Icon = ACCENT[category.id].icon
  // Destaques (2 colunas) só quando fecham a grelha de 3: com 5, 8… é o primeiro;
  // com 4, 7… o primeiro e o último, em ziguezague
  const rest = projects.length % 3
  const isFeatured = (i) =>
    (rest === 2 && i === 0) || (rest === 1 && projects.length > 3 && (i === 0 || i === projects.length - 1))

  return (
    <div className={isFirst ? '' : 'border-t border-deep-border/50 pt-14'}>
      <motion.div
        {...fadeUp(reduced, startDelay)}
        className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="flex items-center gap-3">
          <motion.div whileHover={{ rotate: 8, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400 }}>
            <Icon size={20} className={category.id === 'software' ? 'text-flow' : 'text-signal'} aria-hidden="true" />
          </motion.div>
          <div>
            <h3 className="font-display text-xl font-semibold text-mist sm:text-2xl">{category.title}</h3>
            <p className="mt-0.5 text-sm text-mist-muted">{category.subtitle}</p>
          </div>
        </div>
        <span className={`text-xs font-semibold uppercase tracking-widest ${category.id === 'software' ? 'text-flow' : 'text-signal'}`}>
          {projects.length} projectos
        </span>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <div key={project.id} className={`h-full ${isFeatured(i) ? 'lg:col-span-2' : ''}`}>
            <ProjectCard
              project={project}
              index={i}
              number={startIndex + i + 1}
              featured={isFeatured(i)}
              reduced={reduced}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const reduced = useReducedMotion()

  const grouped = PROJECT_CATEGORIES.map((cat) => ({
    category: cat,
    projects: PROJECTS.filter((p) => p.category === cat.id),
  }))

  // Índice global do primeiro card de cada grupo (para escalonar as animações)
  const startIndexes = grouped.map((_, i) =>
    grouped.slice(0, i).reduce((sum, g) => sum + g.projects.length, 0),
  )

  return (
    <section id="projetos" className="section-padding" aria-labelledby="projects-heading">
      <div className="section-container">
        <SectionHeading
          id="projects-heading"
          label="Trabalho em destaque"
          title="Alguns dos meus projetos"
          description="Software e produção audiovisual organizados por área, com entregas concretas em cada card."
        />

        <div>
          {grouped.map(({ category, projects }, i) => (
            <ProjectGroup
              key={category.id}
              category={category}
              projects={projects}
              startDelay={i * 0.12}
              reduced={reduced}
              isFirst={i === 0}
              startIndex={startIndexes[i]}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
