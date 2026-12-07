export const languages = { en: 'English', pt: 'Português' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'nav.about': 'About',
    'nav.writing': 'Writing',
    'nav.projects': 'Projects',
    'nav.resume': 'Resume',
    'theme.toggle': 'Toggle dark mode',
    'lang.switch': 'Ler em português',
    'lang.short': 'PT',
    'home.greeting': "Hi, I'm Tales.",
    'home.title': 'Platform Engineer in Portugal.',
    'home.intro':
      'Kubernetes is the centre of my work: I build and run the clusters other engineers ship on, with GitOps, autoscaling and policy, on AWS and GCP. I care about reliable clusters, calm incident response and a platform developers enjoy using.',
    'home.intro2':
      'Here I write about Kubernetes and everything underneath it: networking, Linux, distributed systems and Go.',
    'home.recent': 'Recent updates · writing',
    'home.projects': 'Deployments · projects',
    'home.allProjects': 'All projects',
    'home.components': 'Components',
    'status.operational': 'in production',
    'status.upgrading': 'upgrading',
    'banner.title': 'All posts written by a human',
    'banner.body': 'The site is built with the help of AI; the technical writing is mine.',
    'home.allPosts': 'All posts',
    'home.noPosts': 'First posts are on the way.',
    'writing.title': 'Writing',
    'writing.description': 'Notes and deep dives on Kubernetes, and the networking, Linux and Go underneath it.',
    'writing.empty': "Nothing published yet. The first posts are about networking: TCP, TLS and DNS.",
    'writing.rss': 'RSS feed',
    'post.updated': 'Updated',
    'post.back': 'All posts',
    'post.translation': 'Também em português',
    'projects.title': 'Projects',
    'projects.description': 'Things I build to understand Kubernetes in depth, mostly in Go.',
    'projects.status.shipped': 'deployed',
    'projects.status.building': 'rolling out',
    'projects.status.planned': 'queued',
    'projects.source': 'Source',
    'projects.writeup': 'Write-up',
    'resume.title': 'Resume',
    'resume.description': 'Experience, certifications and skills.',
    'resume.experience': 'Experience',
    'resume.certifications': 'Certifications',
    'resume.skills': 'Skills',
    'resume.education': 'Education',
    'resume.download': 'Download PDF',
    'resume.present': 'Present',
    'about.title': 'About',
    'footer.built': 'Built with Astro, served by Cloudflare.',
    '404.title': 'Page not found',
    '404.body': "This page doesn't exist, or it moved.",
    '404.home': 'Back home',
  },
  pt: {
    'nav.about': 'Sobre',
    'nav.writing': 'Artigos',
    'nav.projects': 'Projetos',
    'nav.resume': 'Currículo',
    'theme.toggle': 'Alternar modo escuro',
    'lang.switch': 'Read in English',
    'lang.short': 'EN',
    'home.greeting': 'Oi, eu sou o Tales.',
    'home.title': 'Platform Engineer em Portugal.',
    'home.intro':
      'Kubernetes é o centro do meu trabalho: construo e opero os clusters sobre os quais outros engenheiros entregam software, com GitOps, autoscaling e políticas, na AWS e GCP. Me importo com clusters confiáveis, resposta a incidentes tranquila e uma plataforma que desenvolvedores gostam de usar.',
    'home.intro2':
      'Aqui escrevo sobre Kubernetes e tudo que existe por baixo dele: redes, Linux, sistemas distribuídos e Go.',
    'home.recent': 'Atualizações recentes · artigos',
    'home.projects': 'Implantações · projetos',
    'home.allProjects': 'Todos os projetos',
    'home.components': 'Componentes',
    'status.operational': 'em produção',
    'status.upgrading': 'em atualização',
    'banner.title': 'Todos os artigos escritos por um humano',
    'banner.body': 'O site foi construído com ajuda de IA; os textos técnicos são meus.',
    'home.allPosts': 'Todos os artigos',
    'home.noPosts': 'Os primeiros artigos estão a caminho.',
    'writing.title': 'Artigos',
    'writing.description': 'Notas e estudos aprofundados sobre Kubernetes, e as redes, Linux e Go por baixo dele.',
    'writing.empty': 'Nada publicado ainda. Os primeiros artigos serão sobre redes: TCP, TLS e DNS.',
    'writing.rss': 'Feed RSS',
    'post.updated': 'Atualizado',
    'post.back': 'Todos os artigos',
    'post.translation': 'Also in English',
    'projects.title': 'Projetos',
    'projects.description': 'Coisas que construo para entender Kubernetes a fundo, principalmente em Go.',
    'projects.status.shipped': 'implantado',
    'projects.status.building': 'em implantação',
    'projects.status.planned': 'na fila',
    'projects.source': 'Código',
    'projects.writeup': 'Artigo',
    'resume.title': 'Currículo',
    'resume.description': 'Experiência, certificações e habilidades.',
    'resume.experience': 'Experiência',
    'resume.certifications': 'Certificações',
    'resume.skills': 'Habilidades',
    'resume.education': 'Formação',
    'resume.download': 'Baixar PDF',
    'resume.present': 'Atual',
    'about.title': 'Sobre',
    'footer.built': 'Feito com Astro, servido pela Cloudflare.',
    '404.title': 'Página não encontrada',
    '404.body': 'Esta página não existe, ou mudou de lugar.',
    '404.home': 'Voltar ao início',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

/** Build a path for a language: localePath('pt', '/writing') -> '/pt/writing' */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
}

/** Strip the language prefix from a URL path: '/pt/writing' -> '/writing' */
export function stripLang(pathname: string): string {
  const m = pathname.match(/^\/(pt)(\/.*)?$/);
  return m ? m[2] || '/' : pathname;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'pt' : 'en';
}

export function formatDate(date: Date, lang: Lang, opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' }) {
  return date.toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-GB', { timeZone: 'UTC', ...opts });
}
