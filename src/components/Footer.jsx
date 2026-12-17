import { Github, Linkedin, Mail } from 'lucide-react'
import { CONTACT, NAV_LINKS, SERVICES } from '../data/content'

const SOCIAL = [
  { icon: Github, label: 'GitHub', href: CONTACT.github },
  { icon: Linkedin, label: 'LinkedIn', href: CONTACT.linkedin },
  { icon: Mail, label: 'Email', href: `mailto:${CONTACT.email}` },
]

const linkClass = 'text-sm text-mist-muted transition-colors hover:text-mist'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-deep-border/70 pt-14" role="contentinfo">
      <div className="section-container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#" className="font-display text-xl font-bold tracking-wide text-mist">
              VANDRO<span className="text-flow">.</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist-muted">
              Desenvolvo software e desenho experiências digitais que ajudam negócios a crescer.
            </p>
            <ul className="mt-5 flex gap-2" role="list">
              {SOCIAL.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-deep-border bg-deep-card text-mist-muted transition-colors hover:border-flow/40 hover:text-flow"
                    aria-label={label}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Links rápidos">
            <h2 className="text-sm font-semibold text-mist">Links rápidos</h2>
            <ul className="mt-4 space-y-2.5" role="list">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-mist">Serviços</h2>
            <ul className="mt-4 space-y-2.5" role="list">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#servicos" className={linkClass}>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-mist">Contacto</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-mist-muted" role="list">
              <li>
                <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                  {CONTACT.email}
                </a>
              </li>
              <li>{CONTACT.location}</li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                Disponível para oportunidades
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-deep-border/70 py-6 text-center text-xs text-mist-faint">
          © {year} {CONTACT.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
