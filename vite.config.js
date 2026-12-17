import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { CONTACT, EDUCATION } from './src/data/content.js'

// Domínio público do site. Para mudar: alterar aqui ou definir VITE_SITE_URL
// (em .env.local ou nas variáveis de ambiente da Vercel).
const DEFAULT_SITE_URL = 'https://vandro-correia.vercel.app'

function resolveSiteUrl(mode) {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const raw = env.VITE_SITE_URL || DEFAULT_SITE_URL
  const url = new URL(raw) // falha cedo se o valor for inválido
  return url.origin + url.pathname.replace(/\/$/, '')
}

function personJsonLd(siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: CONTACT.name,
    url: `${siteUrl}/`,
    image: `${siteUrl}/og-image.png`,
    jobTitle: 'Desenvolvedor de Software',
    address: { '@type': 'PostalAddress', addressCountry: 'MZ' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: EDUCATION.institution },
    sameAs: [CONTACT.github, CONTACT.linkedin],
  }
}

// SEO: substitui %SITE_URL% no index.html, injecta JSON-LD e gera robots.txt + sitemap.xml
function seoPlugin(siteUrl) {
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      return {
        html: html.replaceAll('%SITE_URL%', siteUrl),
        tags: [
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(personJsonLd(siteUrl)).replace(/</g, '\\u003c'),
            injectTo: 'head',
          },
        ],
      }
    },
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          `  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>\n` +
          '</urlset>\n',
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const siteUrl = resolveSiteUrl(mode)
  return {
    plugins: [react(), seoPlugin(siteUrl)],
  }
})
