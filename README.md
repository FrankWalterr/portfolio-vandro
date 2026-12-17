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

## Build

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

1. Conectar repositório à Vercel
2. Framework preset: Vite
3. Deploy automático — subdomínio sugerido: `vandro-correia.vercel.app`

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
