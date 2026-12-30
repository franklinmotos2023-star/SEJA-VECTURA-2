export type ProjectGroup = "vendas" | "operacao" | "gestao";

export interface PortfolioProject {
  id: string;
  title: string;
  shortTitle: string;
  group: ProjectGroup;
  groupLabel: string;
  segment: string;
  summary: string;
  fullDescription: string;
  outcomeLabel: string;
  outcomeValue: string;
  features: string[];
  link: string;
  image: string;
  video?: string;
  videoBg?: "dark" | "light";
  imageAlt: string;
  keywords: string[];
  examplePrompt: string;
  reasonTemplate: string;
}

export const WHATSAPP_NUMBER = "5585986828425";
export const CONTACT_EMAIL = "vectura.app@gmail.com";
export const INSTAGRAM_URL = "https://instagram.com/vectura.app";

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "pro-1",
    title: "Site/App de Vendas",
    shortTitle: "Vendas",
    group: "vendas",
    groupLabel: "Vendas",
    segment: "Automóveis, acessórios e peças",
    summary:
      "Vitrine online com carrinho, cupons e painel administrativo para acompanhar propostas, recibos, contratos e pedidos pelo WhatsApp.",
    fullDescription:
      "Site com sistema integrado pensado para lojas que vendem veículos, acessórios e peças. Reúne área de compra intuitiva com carrinho, cupons e sincronização direta com a loja, além de painel admin para propostas, finalização de vendas, recibos e contratos automáticos.",
    outcomeLabel: "Alcance médio",
    outcomeValue: "20 clientes/dia",
    features: [
      "Carrinho de compras e cupons de desconto",
      "Acompanhamento de propostas e pedidos por etapas",
      "Recibos e contratos gerados automaticamente",
      "Envio de mensagens personalizadas via WhatsApp"
    ],
    link: "https://vectura-vendas-ii-177673192884.us-west1.run.app",
    image: "/images/demo-vendas.jpg",
    video: "/assets/aistudio/vectura-vendas-v1_8b0194c0.mp4",
    videoBg: "dark",
    imageAlt: "Vídeo de demonstração do Site/App de Vendas",
    keywords: [
      "site de vendas", "app de vendas", "sistema de vendas", "vender na internet",
      "vender online", "venda online", "vendas online", "loja online", "loja virtual",
      "ecommerce", "e commerce", "carrinho de compra", "carrinho de compras",
      "vender", "vendas", "venda", "catalogo de vendas", "catalogo online"
    ],
    examplePrompt: "Quero um site de vendas com carrinho, cupons e pedidos no WhatsApp",
    reasonTemplate:
      "Este modelo já une vitrine para o cliente, carrinho com cupons e painel completo para pedidos, propostas e recibos."
  },
  {
    id: "pro-2",
    title: "Site/App com Ordem de Serviço",
    shortTitle: "Ordem de serviço",
    group: "operacao",
    groupLabel: "Operação",
    segment: "Oficinas e assistências técnicas",
    summary:
      "Controle em tempo real de ordens de serviço, etapas de reparo, fluxo de caixa e histórico completo de atendimentos.",
    fullDescription:
      "Sistema desenvolvido para organizar ordens de serviço do primeiro diagnóstico até a entrega. Permite acompanhar cada etapa do reparo, consultar histórico de clientes e manter o fluxo financeiro sob controle sem planilhas soltas.",
    outcomeLabel: "Organização",
    outcomeValue: "100% digital",
    features: [
      "Abertura e acompanhamento de O.S. em tempo real",
      "Status de reparo organizado por etapas",
      "Controle integrado de fluxo de caixa",
      "Histórico pesquisável de atendimentos"
    ],
    link: "https://vectura-controle-o-s-177673192884.us-west1.run.app",
    image: "/images/demo-ordem-servico.jpg",
    video: "/assets/aistudio/vectura-os-v1_31a3b12a.mp4",
    videoBg: "light",
    imageAlt: "Vídeo de demonstração do Site/App com Ordem de Serviço",
    keywords: [
      "ordem de servico", "ordens de servico", "controle de os", "sistema de os",
      "app de os", "site de os", "abrir os", "gerenciar os", "oficina mecanica",
      "oficina", "mecanica", "assistencia tecnica", "controle de reparo",
      "controle de reparos", "gestao de servicos", "venda de servico", "venda de servicos",
      "mecflow"
    ],
    examplePrompt: "Preciso controlar ordens de serviço e etapas de reparo da minha oficina",
    reasonTemplate:
      "Este modelo estrutura cada atendimento em etapas claras, com ordens de serviço e fluxo financeiro no mesmo lugar."
  },
  {
    id: "pro-2-b",
    title: "Site/App para Agendamentos",
    shortTitle: "Agendamentos",
    group: "operacao",
    groupLabel: "Operação",
    segment: "Revisões, clínicas e serviços rápidos",
    summary:
      "Reserva online em poucos segundos para horários, revisões e atendimentos com confirmação imediata.",
    fullDescription:
      "Experiência rápida e direta para o cliente escolher serviço, data e horário sem troca infinita de mensagens. Mantém a agenda sincronizada em tempo real e confirma cada reserva automaticamente.",
    outcomeLabel: "Tempo de reserva",
    outcomeValue: "Menos de 1 min",
    features: [
      "Seleção rápida de serviço, data e horário",
      "Agenda sincronizada em tempo real",
      "Confirmação automática para o cliente",
      "Ideal para mobile e atendimento rápido"
    ],
    link: "https://vectura-booking.ai.studio",
    image: "/images/demo-agendamentos.jpg",
    video: "/assets/aistudio/vectura-booking-v1_6cc5a736.mp4",
    videoBg: "light",
    imageAlt: "Vídeo de demonstração do Site/App para Agendamentos",
    keywords: [
      "agendamento", "agendamentos", "agendar", "agenda online", "sistema de agendamento",
      "app de agendamento", "site de agendamento", "marcar horario", "marcar horarios",
      "reserva online", "reservar horario", "sistema de reserva", "sistema de reservas",
      "booking", "marcar consulta", "marcar revisao"
    ],
    examplePrompt: "Quero um app para meus clientes agendarem horários online",
    reasonTemplate:
      "Este modelo permite que seus clientes escolham serviço, data e horário em menos de um minuto, sem filas no WhatsApp."
  },
  {
    id: "pro-2-c",
    title: "Site/App para Estoque",
    shortTitle: "Estoque",
    group: "gestao",
    groupLabel: "Gestão",
    segment: "Almoxarifados, depósitos e lojas",
    summary:
      "Gestão imediata de entradas, saídas, quantidades mínimas e alertas de reposição em tempo real.",
    fullDescription:
      "Painel enxuto e preciso para controlar cada item do seu almoxarifado ou loja. Registra movimentações em segundos, sinaliza produtos em nível crítico e evita perdas por falta ou excesso de mercadoria.",
    outcomeLabel: "Precisão",
    outcomeValue: "99,9% exato",
    features: [
      "Registro ágil de entradas e saídas",
      "Monitoramento de nível crítico por item",
      "Alertas automáticos de reposição",
      "Banco de dados sincronizado e seguro"
    ],
    link: "https://vectura-controle-estoque-177673192884.us-west1.run.app",
    image: "/images/demo-estoque.jpg",
    video: "/assets/aistudio/vectura-estoque-v1_b69555e9.mp4",
    videoBg: "light",
    imageAlt: "Vídeo de demonstração do Site/App para Estoque",
    keywords: [
      "controle de estoque", "gestao de estoque", "sistema de estoque", "app de estoque",
      "site de estoque", "estoque", "inventario", "almoxarifado", "entradas e saidas",
      "entrada e saida"
    ],
    examplePrompt: "Quero controlar entradas, saídas e alertas de reposição no estoque",
    reasonTemplate:
      "Este modelo acompanha entradas, saídas e níveis críticos em tempo real para evitar perdas e rupturas de estoque."
  },
  {
    id: "pro-3",
    title: "Site/App de Ponto Eletrônico",
    shortTitle: "Ponto eletrônico",
    group: "gestao",
    groupLabel: "Gestão",
    segment: "Equipes internas e externas",
    summary:
      "Registro digital seguro de jornada para equipes presenciais ou externas, com conformidade e consulta instantânea.",
    fullDescription:
      "Solução prática para equipes registrarem entrada, pausa e saída pelo celular ou navegador. Centraliza horários em banco de dados seguro e elimina o trabalho manual de fechamento de frequência.",
    outcomeLabel: "Registro",
    outcomeValue: "100% em nuvem",
    features: [
      "Batida de ponto ágil pelo celular ou web",
      "Suporte a equipes internas e externas",
      "Histórico de frequência centralizado",
      "Sincronização segura em tempo real"
    ],
    link: "https://vectura-ponto-eletronico-177673192884.us-west1.run.app/",
    image: "/images/demo-ponto.jpg",
    video: "/assets/aistudio/vectura-ponto-eletronico-v1_51e8f644.mp4",
    videoBg: "light",
    imageAlt: "Vídeo de demonstração do Site/App de Ponto Eletrônico",
    keywords: [
      "ponto eletronico", "ponto digital", "bater ponto", "batida de ponto",
      "registro de ponto", "controle de ponto", "sistema de ponto", "app de ponto",
      "site de ponto", "folha de ponto", "controle de frequencia"
    ],
    examplePrompt: "Preciso de um app de ponto eletrônico para minha equipe registrar horários",
    reasonTemplate:
      "Este modelo oferece registro digital rápido pelo celular ou navegador, com histórico sincronizado para sua equipe."
  }
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface MatchResult {
  primary: PortfolioProject;
  alternatives: PortfolioProject[];
  reason: string;
  exactMatchFound: boolean;
}

export function matchPortfolioProject(rawQuery: string): MatchResult {
  const normalized = normalizeText(rawQuery);
  const tokens = normalized.split(" ").filter((t) => t.length >= 2);
  const paddedQuery = ` ${normalized} `;

  const scored = PORTFOLIO_PROJECTS.map((project) => {
    let score = 0;

    for (const kw of project.keywords) {
      const normalizedKw = normalizeText(kw);
      if (!normalizedKw) continue;

      if (normalizedKw.includes(" ")) {
        if (paddedQuery.includes(` ${normalizedKw} `)) {
          score += 6;
        }
      } else if (tokens.includes(normalizedKw)) {
        score += 3;
      }
    }

    return { project, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const best = scored[0];
  const hasStrongMatch = best.score >= 3;

  return {
    primary: best.project,
    alternatives: scored.slice(1, 3).map((entry) => entry.project),
    reason: hasStrongMatch
      ? best.project.reasonTemplate
      : "Com base na sua ideia, esta base reúne estrutura completa e pode ser totalmente personalizada para o seu negócio.",
    exactMatchFound: hasStrongMatch
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
