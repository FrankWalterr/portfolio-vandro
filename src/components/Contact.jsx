import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { fadeUp } from '../utils/motion'
import { CONTACT, CONTACT_CTA, PROFILE } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'

const LINKS = [
  { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Github, label: 'GitHub', value: `@${CONTACT.githubHandle}`, href: CONTACT.github, external: true },
  { icon: Linkedin, label: 'LinkedIn', value: 'Vandro Correia', href: CONTACT.linkedin, external: true },
  { icon: MapPin, label: 'Localização', value: CONTACT.location, href: null },
]

function ContactRow({ link, delay, reduced }) {
  const Icon = link.icon

  const body = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-fita">
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-medium uppercase tracking-wider text-deep/60">
          {link.label}
        </span>
        <span className="block truncate text-sm font-semibold text-deep">{link.value}</span>
      </span>
      {link.href && (
        <ArrowRight
          size={16}
          className="shrink-0 text-deep/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-deep"
          aria-hidden="true"
        />
      )}
    </>
  )

  const className =
    'group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors'

  return (
    <motion.li {...fadeUp(reduced, delay)}>
      {link.href ? (
        <a
          href={link.href}
          {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className={`${className} hover:border-white/25 hover:bg-white/10`}
        >
          {body}
        </a>
      ) : (
        <div className={className}>{body}</div>
      )}
    </motion.li>
  )
}

export default function Contact() {
  const reduced = useReducedMotion()

  return (
    <section id="contacto" className="section-padding" aria-labelledby="contact-heading">
      <div className="section-container">
        <motion.div
          {...fadeUp(reduced)}
          data-build
          className="relative overflow-hidden rounded-[2rem] bg-mist p-7 text-deep sm:p-10 lg:p-14"
        >
          {/* Luzes de fundo */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-flow-dim/35 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-signal/30 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_80%_30%,black,transparent_70%)]"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-flow-dim">
                {CONTACT_CTA.label}
              </p>
              <h2 id="contact-heading" className="font-display text-display-lg font-semibold text-deep">
                {CONTACT_CTA.title}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-deep/75">{CONTACT_CTA.text}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-flow-dim px-5 py-2.5 text-sm font-semibold text-mist transition-colors hover:bg-fita"
                >
                  Enviar email
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                {PROFILE.cv && (
                  <a
                    href={PROFILE.cv}
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-deep/30 px-5 py-2.5 text-sm font-semibold text-deep transition-colors hover:border-deep hover:bg-deep/10"
                  >
                    Descarregar CV
                    <Download size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <ul className="space-y-3" role="list">
              {LINKS.map((link, i) => (
                <ContactRow key={link.label} link={link} delay={0.1 + i * 0.06} reduced={reduced} />
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
