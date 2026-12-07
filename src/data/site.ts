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
    { label: 'GitHub', href: 'https://github.com/talesrc' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/TODO' },
    { label: 'Email', href: 'mailto:hello@talesribeiro.com' },
  ],
};

// The "Components" block on the home page: what you work with, status-page style.
// status: 'operational' (used in production) | 'upgrading' (actively learning).
export const components = [
  { name: { en: 'Kubernetes platform', pt: 'Plataforma Kubernetes' }, detail: 'ArgoCD, Helm, Karpenter, KEDA, Kyverno', status: 'operational' },
  { name: { en: 'Infrastructure as code', pt: 'Infraestrutura como código' }, detail: { en: 'Terraform on AWS and GCP', pt: 'Terraform na AWS e GCP' }, status: 'operational' },
  { name: { en: 'Observability', pt: 'Observabilidade' }, detail: 'Prometheus, Grafana, Loki', status: 'operational' },
  { name: { en: 'Networking & Linux internals', pt: 'Redes & internals do Linux' }, detail: 'TCP, TLS, DNS, cgroups, eBPF', status: 'upgrading' },
  { name: { en: 'Go', pt: 'Go' }, detail: { en: 'CLIs, exporters, operators', pt: 'CLIs, exporters, operators' }, status: 'upgrading' },
] as const;
