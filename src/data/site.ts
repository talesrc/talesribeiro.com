// Everything personal lives in src/data/. Edit these files to update the site.
export const site = {
  name: 'Tales Ribeiro',
  headline: 'Platform Engineer',
  url: 'https://talesribeiro.com',
  description: {
    en: 'Platform engineer writing about Kubernetes, SRE, networking, Linux and Go.',
    pt: 'Engenheiro de plataforma escrevendo sobre Kubernetes, SRE, redes, Linux e Go.',
  },
  location: { en: 'Portugal', pt: 'Portugal' },
  // TODO: fill in your real handles. Remove any you don't want shown.
  links: [
    { label: 'GitHub', href: 'https://github.com/TODO' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/TODO' },
    { label: 'Email', href: 'mailto:hello@talesribeiro.com' },
  ],
};

// The "Currently" block on the home page. Update it when you move to a new study period.
export const now = {
  updated: '2026-12',
  en: [
    'Going deep on networking: TCP, TLS handshakes, DNS, L4/L7 load balancing and Kubernetes networking.',
    'Writing Go every day, building a small TCP server and DNS resolver.',
    'Working towards Kubestronaut (all five Kubernetes certifications) by the end of 2027.',
  ],
  pt: [
    'Estudando redes a fundo: TCP, handshakes TLS, DNS, balanceamento L4/L7 e redes no Kubernetes.',
    'Escrevendo Go todos os dias, construindo um servidor TCP e um resolvedor DNS simples.',
    'Rumo ao Kubestronaut (as cinco certificações Kubernetes) até o fim de 2027.',
  ],
};
