# Vandro Correia — Portfólio

Portfólio pessoal de Vandro Correia, Desenvolvedor de Software.

## Stack

- React 18 + Vite
- TailwindCSS (design tokens customizados)
- Framer Motion
- Lucide React

## Desenvolvimento

```bash
npm install
npm run dev
```

### Qualidade de código

```bash
npm run lint          # ESLint (regras recomendadas + React Hooks + React Refresh)
npm run format:check  # verifica a formatação com Prettier
npm run format        # aplica a formatação
```

Configuração em `eslint.config.js` e `.prettierrc.json` (sem ponto e vírgula, aspas simples,
largura 110).

## Build

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

1. Conectar repositório à Vercel
2. Framework preset: Vite
3. Deploy automático — subdomínio sugerido: `vandro-correia.vercel.app`

## Domínio e SEO

O domínio público está definido em `vite.config.js` (`DEFAULT_SITE_URL`, actualmente
`https://vandro-correia.vercel.app`). Para o mudar sem editar código, definir
`VITE_SITE_URL` em `.env.local` ou nas variáveis de ambiente da Vercel.

No build, o plugin `portfolio-seo`:

- substitui `%SITE_URL%` no `index.html` (canonical, `og:url`, `og:image`, `twitter:image`);
- injecta dados estruturados JSON-LD (`Person`) a partir de `CONTACT` em `src/data/content.js`;
- gera `robots.txt` e `sitemap.xml` em `dist/`.

A imagem de partilha `public/og-image.png` (1200×630) é gerada a partir de
`scripts/og-image.html` com Chrome/Edge em modo headless (comando no topo desse ficheiro).

## Adicionar screenshots e links aos projetos

Cada projeto em `src/data/content.js` (`PROJECTS`) aceita campos opcionais:

```js
{
  id: 'hotelrez',
  // ...
  image: '/projects/hotelrez.webp',   // ficheiro em public/projects/
  imageAlt: 'Painel de reservas do HotelRez',
  repo: 'https://github.com/<utilizador>/<repositorio>',
  demo: 'https://...',                // demo, vídeo ou publicação
}
```

- Sem `image`, o card mostra o placeholder actual com o domínio.
- Os botões "Código" e "Demo" / "Ver trabalho" só aparecem quando há `repo` ou `demo`.
- Recomendado: imagens em WebP, proporção 4:3 (ex.: 1200×900), até ~200 KB.

## TODOs pendentes (cliente)

- [ ] Screenshots de cada projeto
- [ ] Links individuais dos repositórios GitHub
- [ ] Certificações quando obtidas
