// TODO: review every entry. Client names are deliberately left out; add them only if you're allowed to.
export const resume = {
  pdf: '', // e.g. '/tales-ribeiro-cv.pdf' (put the file in public/). Leave empty to hide the button.
  experience: [
    {
      company: 'Celfocus',
      role: { en: 'Platform Engineer', pt: 'Platform Engineer' },
      start: '2023', // TODO
      end: null as string | null,
      en: [
        'Run Kubernetes platforms with ArgoCD, Helm, Karpenter, KEDA and Kyverno.',
        'Infrastructure as code with Terraform on AWS and GCP.',
        'Observability with Prometheus, Grafana and Loki; incident management and post-incident follow-up.',
        'Built cost attribution per customer and namespace, and led cost reductions of 10% and 30%.',
      ],
      pt: [
        'Opero plataformas Kubernetes com ArgoCD, Helm, Karpenter, KEDA e Kyverno.',
        'Infraestrutura como código com Terraform na AWS e GCP.',
        'Observabilidade com Prometheus, Grafana e Loki; gestão de incidentes e acompanhamento pós-incidente.',
        'Criei atribuição de custos por cliente e namespace, e liderei reduções de custo de 10% e 30%.',
      ],
    },
    {
      company: 'TODO: previous company',
      role: { en: 'Software Engineer', pt: 'Engenheiro de Software' },
      start: '2022', // TODO
      end: '2023' as string | null,
      en: ['TODO: one or two lines on what you built.'],
      pt: ['TODO: uma ou duas linhas sobre o que você construiu.'],
    },
  ],
  certifications: [
    { name: 'Google Cloud Professional Cloud Architect', active: true, status: { en: 'Active', pt: 'Ativa' } },
    { name: 'Kubestronaut: CKA, CKAD, CKS, KCNA, KCSA', active: false, status: { en: 'Target: end of 2027', pt: 'Meta: fim de 2027' } },
    { name: 'Certified Kubernetes Administrator (CKA)', active: false, status: { en: 'Renewing in 2027', pt: 'Renovando em 2027' } },
  ],
  skills: [
    { group: { en: 'Kubernetes', pt: 'Kubernetes' }, items: ['Cluster operations', 'ArgoCD', 'Helm', 'Karpenter', 'KEDA', 'Kyverno'] },
    { group: { en: 'Cloud & IaC', pt: 'Nuvem & IaC' }, items: ['AWS', 'GCP', 'Terraform'] },
    { group: { en: 'Observability', pt: 'Observabilidade' }, items: ['Prometheus', 'Grafana', 'Loki'] },
    { group: { en: 'Languages', pt: 'Linguagens' }, items: ['Go (learning)', 'Bash', 'Python'] },
  ],
  education: [
    { school: 'TODO: university', degree: { en: 'TODO: degree (expected 2028)', pt: 'TODO: curso (previsão 2028)' } },
  ],
};
