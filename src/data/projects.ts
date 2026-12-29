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
    imageAlt: "Notebook e smartphone exibindo o Site/App de Vendas com catálogo, carrinho e recibo",
    keywords: [
      "venda", "vendas", "vender", "loja", "ecommerce", "e-commerce", "catalogo", "vitrine",
      "carrinho", "compra", "compras", "comprar", "cupom", "cupons", "desconto", "pedido",
      "pedidos", "carro", "carros", "automovel", "automoveis", "veiculo", "veiculos", "moto",
      "peca", "pecas", "acessorio", "acessorios", "recibo", "recibos", "contrato", "contratos",
      "proposta", "propostas", "cliente", "comercio", "varejo", "roupa", "roupas", "produto",
      "produtos", "orcamento", "faturar", "faturamento", "pagar", "pagamento", "checkout",
      "restaurante", "delivery", "cardapio", "whatsapp"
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
    imageAlt: "Tablet exibindo o painel Kanban do Site/App com Ordem de Serviço",
    keywords: [
      "ordem", "servico", "servicos", "os", "o.s", "oficina", "mecanica", "mecanico", "reparo",
      "reparos", "conserto", "consertos", "manutencao", "assistencia", "tecnica", "tecnico",
      "celular", "computador", "eletronica", "diagnostico", "fluxo", "caixa", "workflow",
      "mecflow", "etapa", "etapas", "chamado", "chamados", "orcamento", "entrega", "bancada",
      "status", "acompanhar", "producao", "lava", "jato", "funilaria", "estetica", "automotiva"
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
    imageAlt: "Smartphone exibindo a agenda e seleção de horários do Site/App para Agendamentos",
    keywords: [
      "agenda", "agendamento", "agendamentos", "agendar", "marcar", "horario", "horarios",
      "reserva", "reservas", "reservar", "booking", "consulta", "consultas", "revisao",
      "oleo", "troca", "barbearia", "salao", "cabelo", "unha", "estetica", "clinica",
      "medico", "dentista", "psicologo", "personal", "aula", "atendimento", "sessao",
      "rapido", "confirmacao", "fila", "calendario", "data", "hora", "disponibilidade",
      "pet", "banho", "tosa", "quadra", "estudio"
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
    imageAlt: "Monitor exibindo o painel de níveis e SKUs do Site/App para Estoque",
    keywords: [
      "estoque", "inventario", "almoxarifado", "deposito", "entrada", "saida", "entradas",
      "saidas", "reposicao", "alerta", "alertas", "item", "itens", "mercadoria", "mercadorias",
      "produto", "produtos", "sku", "lote", "quantidade", "balanco", "controle", "insumo",
      "insumos", "material", "materiais", "fornecedor", "galpao", "distribuidora", "pecas",
      "falta", "critico", "registro", "movimentacao", "conferencia", "armazenagem"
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
    imageAlt: "Smartphone exibindo o relógio e registro de batidas do Site/App de Ponto Eletrônico",
    keywords: [
      "ponto", "eletronico", "digital", "batida", "bater", "frequencia", "jornada", "escala",
      "turno", "equipe", "equipes", "funcionario", "funcionarios", "colaborador", "colaboradores",
      "rh", "folha", "extra", "extras", "atraso", "falta", "faltas", "presenca", "registro",
      "externo", "externa", "campo", "entrada", "saida", "almoco", "intervalo", "pausa",
      "relogio", "horario de trabalho", "time", "empresa", "gestao de pessoas"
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

  const scored = PORTFOLIO_PROJECTS.map((project) => {
    let score = 0;
    const matchedKeywords: string[] = [];

    for (const kw of project.keywords) {
      const normalizedKw = normalizeText(kw);
      if (normalizedKw.includes(" ")) {
        if (normalized.includes(normalizedKw)) {
          score += 5;
          matchedKeywords.push(kw);
        }
      } else {
        if (tokens.includes(normalizedKw)) {
          score += 3;
          matchedKeywords.push(kw);
        } else if (
          normalizedKw.length >= 4 &&
          tokens.some((tok) => tok.startsWith(normalizedKw) || normalizedKw.startsWith(tok))
        ) {
          score += 1.5;
          matchedKeywords.push(kw);
        }
      }
    }

    // Extra boost if project title words appear directly in query
    const titleWords = normalizeText(project.shortTitle).split(" ").filter((w) => w.length >= 3);
    for (const tw of titleWords) {
      if (tokens.includes(tw)) score += 3.5;
    }

    // Tie-breaker order based on core revenue priority
    return { project, score, matchedKeywords };
  });

  scored.sort((a, b) => b.score - a.score);

  const best = scored[0];
  const hasStrongMatch = best.score > 0;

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
