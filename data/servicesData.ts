export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  timeline: string;
  featured?: boolean;
  mockupType: "websites" | "consulting" | "systems";
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "websites",
    title: "Websites profissionais",
    shortDesc:
      "Sites institucionais, landing pages e e-commerce rápidos e seguros.",
    fullDesc:
      "Projetamos e desenvolvemos plataformas web ultra-rápidas com foco em SEO técnico, conversão comercial e design exclusivo alinhado à sua identidade.",
    deliverables: [
      "Design UI/UX exclusivo responsivo",
      "Otimização Core Web Vitals & SEO",
      "Painel administrativo fácil de gerir",
      "Certificado SSL e deploy em cloud",
    ],
    timeline: "2 a 4 semanas",
    featured: true,
    mockupType: "websites",
  },
  {
    id: "consulting",
    title: "Consultoria Web",
    shortDesc:
      "Orientação estratégica para melhorar a presença e os resultados digitais do seu negócio.",
    fullDesc:
      "Analisamos os objetivos e a presença digital da sua empresa para recomendar soluções web práticas, definir prioridades e apoiar decisões tecnológicas.",
    deliverables: [
      "Análise da presença digital atual",
      "Recomendações de tecnologia e melhorias",
      "Plano de prioridades para o seu projeto web",
      "Acompanhamento e orientação especializada",
    ],
    timeline: "Sob consulta",
    featured: true,
    mockupType: "consulting",
  },
  {
    id: "systems",
    title: "Sistemas Web",
    shortDesc:
      "CRM, ERP, reservas, gestão e plataformas à medida.",
    fullDesc:
      "Arquitetura de software robusta para digitalizar processos internos, controlar operações em tempo real e escalar equipas sem limitações.",
    deliverables: [
      "Controlo de permissões e utilizadores",
      "Dashboards analíticos e relatórios",
      "APIs REST/GraphQL documentadas",
      "Backups automáticos e auditoria",
    ],
    timeline: "6 a 12 semanas",
    featured: true,
    mockupType: "systems",
  },
];