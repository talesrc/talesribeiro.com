// Source: tales_ribeiro_2026.pdf. Kubernetes-related work is listed first in each role.
type Job = {
  company: string;
  role: { en: string; pt: string };
  start: string;
  end: string | null;
  location: string;
  en: string[];
  pt: string[];
};

export const resume = {
  pdf: '', // e.g. '/tales-ribeiro-cv.pdf' (put the file in public/). Leave empty to hide the button.
  experience: [
    {
      company: 'Celfocus',
      role: { en: 'Cloud Engineer', pt: 'Cloud Engineer' },
      start: 'Mar 2026',
      end: null,
      location: 'Lisbon, Portugal',
      en: [
        'Build cloud infrastructure on AWS and GCP for AI and big data workloads, combining GKE with serverless services (Glue, Bedrock, BigQuery).',
        'Hardened the secure SDLC: automated secret rotation, dependency and container scanning, and Kubernetes-native policy with Kyverno.',
        'Contribute to a FinOps initiative for cost visibility and accountability.',
      ],
      pt: [
        'Construo infraestrutura em nuvem na AWS e GCP para cargas de IA e big data, combinando GKE com serviços serverless (Glue, Bedrock, BigQuery).',
        'Reforcei o SDLC seguro: rotação automática de segredos, varredura de dependências e contêineres, e políticas nativas do Kubernetes com Kyverno.',
        'Contribuo para uma iniciativa de FinOps de visibilidade e responsabilidade de custos.',
      ],
    },
    {
      company: 'NEES',
      role: { en: 'DevOps Engineer', pt: 'DevOps Engineer' },
      start: 'Feb 2025',
      end: null,
      location: 'Remote, Brazil',
      en: [
        'Designed and deployed Kubernetes-based AWS infrastructure for an application of the Brazilian Ministry of Education.',
        'Secured clusters with Pod Security Standards enforced by Kyverno, least-privilege access, and Istio for mTLS and network observability.',
        'Built GitOps delivery with GitLab CI and ArgoCD.',
        'Lead the DevOps roadmap, mentor engineers, and drove SRE practices: incident playbooks, alerting standards, Prometheus and Grafana.',
      ],
      pt: [
        'Projetei e implantei infraestrutura AWS baseada em Kubernetes para uma aplicação do Ministério da Educação.',
        'Protegi clusters com Pod Security Standards aplicados via Kyverno, acesso de menor privilégio e Istio para mTLS e observabilidade de rede.',
        'Construí entrega GitOps com GitLab CI e ArgoCD.',
        'Lidero o roadmap de DevOps, oriento engenheiros e impulsionei práticas de SRE: playbooks de incidentes, padrões de alertas, Prometheus e Grafana.',
      ],
    },
    {
      company: 'Liferay',
      role: { en: 'DevOps Engineer', pt: 'DevOps Engineer' },
      start: 'Jan 2024',
      end: 'Nov 2025',
      location: 'Recife, Brazil',
      en: [
        'Maintained 50+ Kubernetes clusters on GCP with Terraform, Terragrunt, Helm and ArgoCD.',
        'Brought observability to many services with Prometheus and Grafana.',
        'Built a GCP billing breakdown in BigQuery with cost anomaly alerts and cost per Kubernetes namespace; contributed to a near 10% cost reduction.',
        'Automated processes with Bash, TypeScript and GitHub Actions, and led PoCs that changed how the team worked.',
      ],
      pt: [
        'Mantive mais de 50 clusters Kubernetes na GCP com Terraform, Terragrunt, Helm e ArgoCD.',
        'Levei observabilidade a diversos serviços com Prometheus e Grafana.',
        'Criei um detalhamento de custos da GCP no BigQuery com alertas de anomalia e custo por namespace do Kubernetes; contribuí para uma redução de quase 10%.',
        'Automatizei processos com Bash, TypeScript e GitHub Actions, e liderei PoCs que mudaram a forma de trabalho do time.',
      ],
    },
    {
      company: 'Liferay',
      role: { en: 'Associate Incident Management Specialist', pt: 'Associate Incident Management Specialist' },
      start: 'Sep 2023',
      end: 'Dec 2023',
      location: 'Recife, Brazil',
      en: [
        'Kept Kubernetes environments highly available with Opsgenie and Pingdom, meeting SLAs.',
        'Led root cause analyses after outages, driving long-term stability fixes.',
      ],
      pt: [
        'Mantive ambientes Kubernetes com alta disponibilidade usando Opsgenie e Pingdom, cumprindo SLAs.',
        'Liderei análises de causa raiz após incidentes, gerando melhorias de estabilidade de longo prazo.',
      ],
    },
    {
      company: 'Tecsinapse',
      role: { en: 'DevOps Engineer Intern', pt: 'Estagiário DevOps' },
      start: 'May 2022',
      end: 'Jul 2023',
      location: 'Remote, Brazil',
      en: [
        'Automated the lifecycle of idle AWS and Kubernetes resources with Lambda, Python, Jenkins and GitHub Actions, contributing to a 30% AWS cost reduction.',
        "Took a QA team's Jenkins pipeline from daily failures to zero.",
      ],
      pt: [
        'Automatizei o ciclo de vida de recursos ociosos na AWS e Kubernetes com Lambda, Python, Jenkins e GitHub Actions, contribuindo para reduzir 30% dos custos AWS.',
        'Levei o pipeline Jenkins do time de QA de falhas diárias a zero.',
      ],
    },
    {
      company: 'Praieiro (FACEPE)',
      role: { en: 'Software Engineer', pt: 'Engenheiro de Software' },
      start: 'Jan 2022',
      end: 'Dec 2022',
      location: 'Remote, Brazil',
      en: [
        'Built two mobile apps and a REST API with React Native, TypeScript and PostgreSQL.',
        'Containerised the apps with Docker and automated deployments to Heroku and AWS; mentored junior developers.',
      ],
      pt: [
        'Desenvolvi dois aplicativos móveis e uma API REST com React Native, TypeScript e PostgreSQL.',
        'Containerizei as aplicações com Docker e automatizei deploys para Heroku e AWS; orientei desenvolvedores juniores.',
      ],
    },
  ] as Job[],
  certifications: [
    {
      name: 'Certified Kubernetes Administrator (CKA)',
      active: true,
      href: 'https://www.credly.com/badges/67fa30d2-1132-4677-9950-c501bdb1a816',
      status: { en: 'Valid until Dec 2026', pt: 'Válida até dez 2026' },
    },
    {
      name: 'Google Cloud Professional Cloud Architect',
      active: true,
      href: 'https://www.credly.com/badges/32602396-0435-482c-b847-f3f1bb0d0a1e/public_url',
      status: { en: 'Valid until Sep 2027', pt: 'Válida até set 2027' },
    },
  ],
  skills: [
    { group: { en: 'Kubernetes', pt: 'Kubernetes' }, items: ['GKE', 'Helm', 'ArgoCD', 'Kyverno', 'Istio', 'Karpenter', 'KEDA'] },
    { group: { en: 'Cloud & IaC', pt: 'Nuvem & IaC' }, items: ['AWS', 'GCP', 'Terraform', 'Terragrunt', 'Docker'] },
    { group: { en: 'CI/CD', pt: 'CI/CD' }, items: ['GitLab CI', 'GitHub Actions', 'Jenkins'] },
    { group: { en: 'Observability', pt: 'Observabilidade' }, items: ['Prometheus', 'Grafana', 'Opsgenie'] },
    { group: { en: 'Programming', pt: 'Programação' }, items: ['Bash', 'Python', 'TypeScript', 'Go'] },
    { group: { en: 'Languages', pt: 'Idiomas' }, items: ['Portuguese (native)', 'English (B2)'] },
  ],
};
