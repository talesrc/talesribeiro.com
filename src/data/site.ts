// Everything personal lives in src/data/. Edit these files to update the site.
export const site = {
  name: 'Tales Ribeiro',
  headline: 'Platform Engineer',
  url: 'https://talesribeiro.com',
  description: {
    en: 'Platform engineer focused on Kubernetes, writing about Kubernetes and the networking, Linux and Go underneath it.',
    pt: 'Engenheiro de plataforma focado em Kubernetes, escrevendo sobre Kubernetes e as redes, Linux e Go por baixo dele.',
  },
  location: { en: 'Portugal', pt: 'Portugal' },
  links: [
    { label: 'GitHub', href: 'https://github.com/talesrc' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/talesrc' },
    { label: 'Email', href: 'mailto:tales.ribeirop@gmail.com' },
  ],
};

// The "Components" block on the home page: what you work with.
import type { IconName } from '../components/Icon.astro';

export const components: { icon: IconName; name: { en: string; pt: string }; detail: string | { en: string; pt: string } }[] = [
  { icon: 'pod', name: { en: 'Kubernetes', pt: 'Kubernetes' }, detail: { en: 'cluster operations, GitOps, autoscaling, policy', pt: 'operação de clusters, GitOps, autoscaling, políticas' } },
  { icon: 'stack', name: { en: 'Kubernetes ecosystem', pt: 'Ecossistema Kubernetes' }, detail: 'ArgoCD, Helm, Karpenter, KEDA, Kyverno' },
  { icon: 'iac', name: { en: 'Infrastructure as code', pt: 'Infraestrutura como código' }, detail: { en: 'Terraform on AWS and GCP', pt: 'Terraform na AWS e GCP' } },
  { icon: 'chart', name: { en: 'Observability', pt: 'Observabilidade' }, detail: 'Prometheus, Grafana, Loki' },
  { icon: 'network', name: { en: 'Networking & Linux internals', pt: 'Redes & internals do Linux' }, detail: 'TCP, TLS, DNS, cgroups, eBPF' },
  { icon: 'code', name: { en: 'Go', pt: 'Go' }, detail: { en: 'CLIs, exporters, operators', pt: 'CLIs, exporters, operators' } },
];
