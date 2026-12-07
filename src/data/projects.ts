// Status: 'planned' | 'building' | 'shipped'. Add `repo` and `post` links as projects ship.
export type Project = {
  name: string;
  status: 'planned' | 'building' | 'shipped';
  year: string;
  stack: string[];
  repo?: string;
  post?: string;
  en: string;
  pt: string;
};

export const projects: Project[] = [
  {
    name: 'TCP server & DNS resolver',
    status: 'building',
    year: '2027',
    stack: ['Go', 'TCP', 'DNS'],
    en: 'A small TCP server and a recursive DNS resolver written from scratch, to understand connection lifecycles and how a query really gets answered.',
    pt: 'Um servidor TCP e um resolvedor DNS recursivo escritos do zero, para entender o ciclo de vida das conexões e como uma consulta é realmente respondida.',
  },
  {
    name: 'procstat',
    status: 'planned',
    year: '2027',
    stack: ['Go', 'Cobra', 'Linux'],
    en: 'A CLI that reads /proc and reports process, memory and file-descriptor usage. Built while studying Linux internals.',
    pt: 'Uma CLI que lê o /proc e mostra uso de processos, memória e descritores de arquivo. Feita enquanto estudo internals do Linux.',
  },
  {
    name: 'Custom Prometheus exporter',
    status: 'planned',
    year: '2027',
    stack: ['Go', 'Prometheus'],
    en: 'An exporter for a metric I wished I had in production, with tests and a Grafana dashboard.',
    pt: 'Um exporter para uma métrica que eu queria ter em produção, com testes e um dashboard no Grafana.',
  },
  {
    name: 'Hardened Go service on Kubernetes',
    status: 'planned',
    year: '2027',
    stack: ['Go', 'Kubernetes', 'Terraform', 'Docker'],
    en: 'A tested HTTP service, containerised and deployed to Kubernetes with Terraform, hardened with CKS practices.',
    pt: 'Um serviço HTTP testado, em contêiner e implantado no Kubernetes com Terraform, endurecido com práticas do CKS.',
  },
  {
    name: 'Postgres backup operator',
    status: 'planned',
    year: '2028',
    stack: ['Go', 'kubebuilder', 'Postgres'],
    en: 'A Kubernetes operator that manages backups and failover for Postgres, tested against real failure scenarios in a home lab.',
    pt: 'Um operator Kubernetes que gerencia backups e failover do Postgres, testado contra falhas reais em um home lab.',
  },
];
