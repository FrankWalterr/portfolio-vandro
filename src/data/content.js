export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#stack', label: 'Stack' },
  { href: '#percurso', label: 'Percurso' },
  { href: '#contacto', label: 'Contacto' },
]

export const CONTACT = {
  name: 'Vandro Correia',
  github: 'https://github.com/VandroCr',
  githubHandle: 'VandroCr',
  email: 'vandrocr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vandro-correia-1b6935378',
  location: 'Moçambique',
}

export const DEV_STACK = {
  Linguagens: ['Java', 'Python', 'JavaScript', 'SQL', 'HTML5', 'CSS3'],
  Frameworks: ['Spring Boot', 'React', 'FastAPI'],
  Mobile: ['React Native', 'Android'],
  'Bases de Dados': ['MySQL', 'H2 Database'],
  Ferramentas: [
    'Git',
    'GitHub',
    'IntelliJ IDEA',
    'VS Code',
    'NetBeans',
    'MySQL Workbench',
    'Maven',
    'Postman',
    'JMeter',
    'Packet Tracer',
    'VMware',
  ],
  'Outras tecnologias': [
    'REST APIs',
    'JWT Authentication',
    'RabbitMQ',
    'OCR',
    'Metabase',
    'Linux (básico)',
  ],
}

export const DESIGN_STACK = {
  Competências: [
    'Design gráfico',
    'Edição de vídeo',
    'Motion Graphics (básico/intermédio)',
    'Produção de conteúdos para redes sociais',
    'Identidade visual',
    'Criação de thumbnails',
    'Edição de fotografias',
    'Captação e edição de áudio',
    'Storytelling visual',
  ],
  Ferramentas: [
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Adobe Premiere Pro',
    'Adobe After Effects',
    'CapCut',
    'Canva',
    'FL Studio (produção e edição de áudio)',
    'Sony Vegas Pro',
  ],
}

export const PROFESSIONAL_ROLES = [
  {
    id: 'zsystems',
    title: 'UX/UI Designer',
    company: 'Z-Systems',
    roleType: 'Colaborador',
    location: 'Beira, Moçambique',
    website: 'https://zsystems.vercel.app',
    websiteLabel: 'zsystems.vercel.app',
    description:
      'Membro da equipa de uma empresa de tecnologia sediada em Beira, focada em desenvolvimento de websites, sistemas web e soluções digitais para negócios.',
    focus:
      'Design de interfaces e optimização da experiência do utilizador nos projectos da empresa, da wireframe ao pixel final.',
    highlights: [
      'UI para websites e sistemas web',
      'Optimização de UX',
      'Colaboração com equipa de desenvolvimento',
    ],
    current: true,
  },
  {
    id: 'audiovisual',
    title: 'Design & Produção Audiovisual',
    roleType: 'Experiência independente',
    description:
      'Criação de conteúdos visuais e audiovisuais para redes sociais, marcas e projectos pessoais, combinando criatividade com rigor técnico para materiais atrativos e profissionais.',
    deliverables: [
      'Produção de vídeos promocionais',
      'Reels e Shorts para redes sociais',
      'Design de posts e banners',
      'Criação de identidades visuais',
      'Produção de conteúdos audiovisuais para eventos e projetos',
    ],
  },
]

export const PROJECT_CATEGORIES = [
  {
    id: 'software',
    title: 'Desenvolvimento de software',
    subtitle: 'Sistemas web e mobile, APIs e bases de dados para contextos reais.',
  },
  {
    id: 'audiovisual',
    title: 'Design & audiovisual',
    subtitle: 'Conteúdos visuais e produção multimédia para marcas e redes sociais.',
  },
]

/*
 * Campos opcionais de cada projecto (omitir quando não existirem):
 *   image    → caminho a partir de /public, ex.: '/projects/hotelrez.webp'
 *              (sem imagem, o card mostra o placeholder com o domínio)
 *   imageAlt → descrição da imagem; por omissão usa "Captura de ecrã de <name>"
 *   repo     → URL do repositório GitHub (botão "Código")
 *   demo     → URL de demo, vídeo ou publicação (botão "Demo" / "Ver trabalho")
 */
export const PROJECTS = [
  {
    id: 'gestao-academica',
    image: '/projects/gestao-academica.svg',
    imageAlt: 'Ilustração do painel de gestão académica da UCM – FEG, com lista de estudantes e estados de crédito, ligando a Secretaria ao Controlo de Crédito',
    category: 'software',
    name: 'Sistema Web para Gestão Académica (UCM)',
    description:
      'Plataforma que liga a Secretaria e o Controlo de Crédito da FEG, centralizando informação académica e reduzindo trocas manuais entre departamentos.',
    technologies: ['Spring Boot', 'Java', 'MySQL', 'HTML/CSS', 'JavaScript'],
    domain: 'Académico',
  },
  {
    id: 'hotelrez',
    image: '/projects/hotelrez.svg',
    imageAlt: 'Ilustração do HotelRez: cartão de quarto com reserva, calendário de datas e gráfico de desempenho JMeter',
    category: 'software',
    name: 'HotelRez',
    description:
      'Plataforma full-stack de reservas hoteleiras (backend, frontend e base de dados), com testes automatizados, gestão de defeitos e testes de performance com JMeter.',
    technologies: ['Spring Boot', 'React', 'TypeScript', 'MySQL', 'JMeter'],
    domain: 'Hotelaria',
  },
  {
    id: 'ocr-ia',
    image: '/projects/ocr-ia.svg',
    imageAlt: 'Ilustração do Sistema OCR: documento digitalizado com campos detectados e resposta JSON da API',
    category: 'software',
    name: 'Sistema OCR com IA',
    description:
      'API de reconhecimento óptico de caracteres que extrai texto de documentos digitalizados, pronta para integração com outros sistemas.',
    technologies: ['Python', 'FastAPI', 'OCR'],
    domain: 'OCR',
  },
  {
    id: 'porto-ressano',
    image: '/projects/porto-ressano.webp',
    imageAlt:
      'Ilustração do Corredor de Maputo: mapa com camiões em trânsito entre o Porto de Maputo e Ressano Garcia, lista de camiões activos, integração Spring Boot ↔ FastAPI e fila RabbitMQ',
    category: 'software',
    name: 'Sistema Integrado Porto de Maputo – Ressano Garcia',
    description:
      'Integração de sistemas para comunicação e acompanhamento de veículos de carga entre o Porto de Maputo e a fronteira de Ressano Garcia, desenvolvida na disciplina de Arquitectura e Integração de Sistemas de Informação.',
    technologies: ['FastAPI', 'Spring Boot', 'RabbitMQ'],
    domain: 'Logística',
  },
  {
    id: 'apps-mobile',
    image: '/projects/apps-mobile.webp',
    imageAlt:
      'Ilustração de uma aplicação mobile em React Native: lista de encomendas com estados e ecrã de seguimento com mapa, chegada prevista e etapas da entrega',
    category: 'software',
    name: 'Aplicações Mobile',
    description:
      'Interfaces mobile para Android com navegação entre ecrãs e consumo de APIs REST.',
    technologies: ['React Native', 'JavaScript', 'REST APIs'],
    domain: 'Mobile',
  },
  {
    id: 'dashboard-bi',
    image: '/projects/dashboard-bi.webp',
    imageAlt:
      'Ilustração de um painel Metabase de operações: indicadores, gráfico de operações por mês, distribuição por categoria e consulta SQL',
    category: 'software',
    name: 'Dashboard BI',
    description:
      'Dashboards analíticos com Metabase para apoiar decisões operacionais com indicadores visuais e consultas sobre dados reais.',
    technologies: ['Metabase', 'SQL', 'MySQL'],
    domain: 'BI',
  },
  {
    id: 'videos-promocionais',
    video: '/projects/videos-promocionais.mp4',
    image: '/projects/videos-promocionais.webp',
    imageAlt:
      'Animação de uma montagem de vídeo promocional: pré-visualização com o título «A sua marca em movimento», correcção de cor e linha de tempo com as cenas',
    category: 'audiovisual',
    name: 'Produção de vídeos promocionais',
    description:
      'Vídeos para marcas e negócios com narrativa visual clara, edição profissional e foco em conversão.',
    technologies: ['Premiere Pro', 'After Effects', 'CapCut'],
    domain: 'Vídeo',
  },
  {
    id: 'reels-shorts',
    video: '/projects/reels-shorts.mp4',
    image: '/projects/reels-shorts.webp',
    imageAlt:
      'Animação de três telemóveis com conteúdo vertical para Instagram Reels, TikTok e YouTube Shorts, com visualizações a subir',
    category: 'audiovisual',
    name: 'Reels e Shorts para redes sociais',
    description:
      'Conteúdo vertical optimizado para Instagram, TikTok e YouTube Shorts: ritmo, legibilidade e impacto em poucos segundos.',
    technologies: ['CapCut', 'Premiere Pro', 'After Effects'],
    domain: 'Social',
  },
  {
    id: 'posts-banners',
    image: '/projects/posts-banners.webp',
    imageAlt:
      'Três posts para redes sociais: o 25 de Junho, Dia da Independência de Moçambique, uma promoção Spotify Premium e o Dia das Crianças para a ZSystems',
    category: 'audiovisual',
    name: 'Design de posts e banners',
    description:
      'Peças gráficas para redes sociais e campanhas digitais: layouts consistentes, legíveis e alinhados com a identidade da marca.',
    technologies: ['Photoshop', 'Illustrator', 'Canva'],
    domain: 'Design',
  },
  {
    id: 'identidades-visuais',
    image: '/projects/identidades-visuais.webp',
    imageAlt:
      'Identidade visual da ZSystems: logótipo em versão clara e escura e paleta de cores',
    category: 'audiovisual',
    name: 'Criação de identidades visuais',
    description:
      'Logotipos, paletas de cor e sistemas visuais completos para marcas e projectos, da concepção à aplicação.',
    technologies: ['Illustrator', 'Photoshop', 'Canva'],
    domain: 'Branding',
  },
]

export const TIMELINE = [
  {
    year: '2023',
    title: 'Início da Licenciatura',
    description: 'Primeiros projetos em Java e fundamentos de engenharia de software na UCM – FEG.',
  },
  {
    year: '2024',
    title: 'Spring Boot & REST APIs',
    description: 'Desenvolvimento de APIs REST, modelação de bases de dados e sistemas web completos.',
  },
  {
    year: '2025',
    title: 'FastAPI, OCR & Metabase',
    description: 'Integração de IA para OCR, dashboards de BI e projetos de maior escala técnica.',
  },
  {
    year: '2026',
    title: 'Produção, Z-Systems & mercado',
    description:
      'Colaboração UX/UI na Z-Systems (Beira), consolidação de projectos de software e procura activa do primeiro emprego como developer.',
    current: true,
  },
]

export const EDUCATION = {
  degree: 'Licenciatura em Tecnologias de Informação',
  institution: 'Universidade Católica de Moçambique (UCM – FEG)',
  status: '4.º ano · Em curso',
}

export const CERTIFICATION_GOALS = [
  { provider: 'Cisco', focus: 'Redes & Segurança' },
  { provider: 'AWS', focus: 'Cloud Computing' },
  { provider: 'Google', focus: 'Data Analytics' },
  { provider: 'Microsoft', focus: 'Azure Fundamentals' },
]

// Abertura (Hero). As linhas do parágrafo são fixas: cada uma entra por máscara.
export const HERO = {
  name: 'Vandro Correia',
  title: 'Vandro Correia, Desenvolvedor de Software e UX/UI Designer',
  kicker: 'Desenvolvedor de Software · UX/UI Designer',
  lines: [
    'Colaborador na Z-Systems (Beira), construo',
    'APIs REST, aplicações web, interfaces e',
    'conteúdos visuais para negócios reais.',
  ],
  cta: { label: 'Ver projetos', href: '#projetos' },
  place: 'Moçambique',
  timeZone: 'Africa/Maputo',
  status: 'Disponível para emprego & estágio',
  hint: '[ role para entrar ]',
  photo: '/vandro-recorte.webp', // foto recortada (fundo transparente)
}

export const ABOUT_PARAGRAPHS = [
  'Estudante do 4.º ano da Licenciatura em Tecnologias de Informação na Universidade Católica de Moçambique (UCM – FEG). Trabalho com desenvolvimento de software, aplicações web e mobile, APIs, bases de dados e análise de dados, sempre orientado a problemas reais.',
  'Construo sistemas que ligam departamentos, processos e dados. Em paralelo, actuo como UX/UI Designer na Z-Systems (Beira) e produzo conteúdos visuais e audiovisuais, da interface ao vídeo promocional.',
  'Objectivo imediato: iniciar carreira como Desenvolvedor de Software, contribuindo para projectos inovadores enquanto evoluo tecnicamente em equipas de produção.',
]

/*
 * Foto e CV: colocar os ficheiros em /public e indicar o caminho aqui.
 * Enquanto forem null, o site mostra o monograma no lugar da foto e esconde
 * o botão de descarregar o CV.
 */
export const PROFILE = {
  photo: '/vandro.jpg',
  photoAlt: 'Fotografia de Vandro Correia',
  cv: '/cv-vandro-correia.pdf',
  signature: 'Vandro Correia',
}

export const ABOUT = {
  label: 'Sobre mim',
  title: 'Construo soluções que resolvem problemas reais.',
}

const START_YEAR = 2023
const TECH_COUNT = new Set(Object.values(DEV_STACK).flat()).size

export const STATS = [
  { id: 'projetos', value: PROJECTS.length, suffix: '', label: 'Projetos realizados' },
  { id: 'tecnologias', value: TECH_COUNT, suffix: '', label: 'Tecnologias de software' },
  { id: 'anos', value: new Date().getFullYear() - START_YEAR, suffix: '+', label: 'Anos de formação em TI' },
  { id: 'areas', value: 2, suffix: '', label: 'Áreas: software & design' },
]

export const SERVICES_INTRO = {
  label: 'Serviços',
  title: 'O que posso fazer por ti',
  description: 'Da interface ao servidor, e da marca ao vídeo: entregas completas para negócios reais.',
}

export const SERVICES = [
  {
    id: 'uxui',
    title: 'Design UX/UI',
    text: 'Interfaces claras e centradas no utilizador, do wireframe ao protótipo final.',
  },
  {
    id: 'web',
    title: 'Web & mobile',
    text: 'Aplicações web e mobile responsivas e funcionais com React, React Native e Spring Boot.',
  },
  {
    id: 'api',
    title: 'APIs & bases de dados',
    text: 'APIs REST seguras, modelação de dados e integração entre sistemas.',
  },
  {
    id: 'media',
    title: 'Design & audiovisual',
    text: 'Identidades visuais, posts, vídeos promocionais e Reels para marcas.',
  },
]

export const CONTACT_CTA = {
  label: 'Vamos trabalhar juntos',
  title: 'Tens um projeto em mente?',
  text: 'Estou à procura de emprego ou estágio como Desenvolvedor de Software e aberto a novos projetos em Moçambique, na África Austral e em remoto.',
}

// Vídeos (ficheiros locais em /public/videos, formato vertical 9:16)
export const VIDEOS_INTRO = {
  label: 'Vídeos',
  title: 'Trabalho audiovisual',
  description: 'Vídeos verticais pensados para redes sociais. Carrega em reproduzir para ver.',
}

export const VIDEOS = [
  {
    id: 'zsystems-camisas',
    title: 'Camisas Z-Systems',
    type: 'Vídeo promocional',
    duration: '0:29',
    description: 'Promoção das camisas da Z-Systems em formato vertical para redes sociais.',
    src: '/videos/zsystems-camisas.mp4',
    poster: '/videos/zsystems-camisas.jpg',
    hasAudio: false, // o ficheiro original não tem faixa de áudio
  },
  {
    id: 'promo-noivado',
    title: 'Noivado de Albertina & Crimildo',
    type: 'Promo de evento',
    duration: '0:31',
    description: 'Vídeo promocional do noivado, com ritmo e narrativa pensados para partilhar.',
    src: '/videos/promo-noivado.mp4',
    poster: '/videos/promo-noivado.jpg',
    hasAudio: true,
  },
]
