export type PortfolioCategory =
  | "Todos"
  | "Websites"
  | "Mobile"
  | "Sistemas Web"
  | "IA & Automação";

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, "Todos">;
  badge: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  year: string;
  mockupVariant: "web" | "mobile" | "erp" | "ai";
  image?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "sige",
    title: "SIGE — Sistema Integrado de Gestão Escolar",
    client: "Instituições de Ensino",
    category: "Sistemas Web",
    badge: "Projeto Destacado",
    summary:
      "Sistema integrado para gestão escolar, administrativo e académica.",
    challenge:
      "Centralizar processos escolares, simplificar a gestão administrativa e oferecer uma visão organizada das informações da instituição.",
    solution:
      "Desenvolvemos uma plataforma web integrada para apoiar a gestão escolar, estudantes, turmas, processos académicos e operações administrativas.",
    metrics: [
      { label: "Gestão integrada", value: "360°" },
      { label: "Processos digitais", value: "Centralizados" },
      { label: "Acesso", value: "Web" },
    ],
    stack: ["Sistema Web", "Gestão Escolar", "Dashboard", "Base de Dados"],
    year: "2026",
    mockupVariant: "erp",
    image: "/site/sige.png",
  },
];