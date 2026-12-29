import { useState, useEffect } from "react";
import { 
  ArrowUpRight, 
  Check, 
  ChevronRight, 
  X, 
  Zap, 
  Smartphone, 
  Globe,
  ExternalLink,
  ChevronDown,
  Instagram,
  Phone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- TYPES ---
interface Project {
  id: string;
  title: string;
  category: "apps";
  tag: string;
  client: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  accentText: string;
  link: string;
  mockUI: {
    title: string;
    status: string;
    actionLabel: string;
  };
}

export default function App() {
  // --- STATE ---
  const [accent, setAccent] = useState<"purple" | "green" | "yellow">("purple");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPortfolioExpanded, setIsPortfolioExpanded] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentScroll = window.scrollY;
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- MOCK DATA ---
  const projects: Project[] = [
    {
      id: "pro-1",
      title: "Site/App de Vendas 🛒",
      category: "apps",
      tag: "Site com Sistema Integrado",
      client: "Vectura Comercial",
      description: "Site com sistema integrado voltado para lojas que vendem automóveis, acessórios e peças. Contém área de compras com carrinho, cupons e sincronização com a loja, além de painel admin para propostas, recibos/contratos automáticos e WhatsApp integrado.",
      metricLabel: "Média de Clientes Alcançados",
      metricValue: "20 clientes por dia",
      accentText: "Hospedado em Cloud Run estável",
      link: "https://vectura-vendas-ii-177673192884.us-west1.run.app",
      mockUI: {
        title: "Vectura Vendas Portal",
        status: "Ativo: Production",
        actionLabel: "Explorar Vendas"
      }
    },
    {
      id: "pro-2",
      title: "Site/App com Ordem de Serviço 🧰",
      category: "apps",
      tag: "Gestão Operacional",
      client: "Mecânicas e Oficinas",
      description: "Controle inteligente de ordens de serviço, fluxo de caixa e status de reparo em tempo real para oficinas mecânicas automotivas.",
      metricLabel: "Status do Painel",
      metricValue: "100% Organizado",
      accentText: "Interface responsiva brutalista de alta performance",
      link: "https://vectura-controle-o-s-177673192884.us-west1.run.app",
      mockUI: {
        title: "MecFlow O.S. Dashboard",
        status: "Online: Sincronizado",
        actionLabel: "Ver MecFlow"
      }
    },
    {
      id: "pro-2-b",
      title: "Site/App para Agendamentos 🏍️",
      category: "apps",
      tag: "Agendamento de Serviços",
      client: "Oficinas de Motos & Carros",
      description: "Agendamento rápido e intuitivo de revisões, trocas de óleo e manutenções preventivas com confirmação direta e automática.",
      metricLabel: "Tempo Médio",
      metricValue: "< 1 Minuto",
      accentText: "Agenda sincronizada em tempo real",
      link: "https://vectura-booking.ai.studio",
      mockUI: {
        title: "Quick Service Booking",
        status: "Ativo: Produção",
        actionLabel: "Ver Quick Service"
      }
    },
    {
      id: "pro-2-c",
      title: "Site/App para Estoque 📦",
      category: "apps",
      tag: "Gestão de Inventário",
      client: "Almoxarifado & Lojas",
      description: "Controle completo e imediato de entradas, saídas, níveis críticos de estoque e emissão inteligente de alertas de reposição de itens.",
      metricLabel: "Precisão de Dados",
      metricValue: "99.9% Exato",
      accentText: "Banco de dados sincronizado e seguro",
      link: "https://vectura-controle-estoque-177673192884.us-west1.run.app",
      mockUI: {
        title: "Controle de Estoque Pro",
        status: "Conectado: Database",
        actionLabel: "Ver Controle de Estoque"
      }
    },
    {
      id: "pro-3",
      title: "Site/App de Ponto Eletrônico ⏰",
      category: "apps",
      tag: "Aplicativo de Ponto",
      client: "Controle de Frequência",
      description: "Uma solução prática e segura de ponto digital para equipes externas e internas, com registro ágil de batidas e conformidade total.",
      metricLabel: "Taxa de Segurança",
      metricValue: "Integração Segura",
      accentText: "Banco de dados sincronizado em tempo real",
      link: "https://vectura-ponto-eletronico-177673192884.us-west1.run.app/",
      mockUI: {
        title: "Ponto Eletrônico Mobile",
        status: "Sucesso de Carga",
        actionLabel: "Abrir Ponto Eletrônico"
      }
    }
  ];

  // --- DYNAMIC THEME HELPERS ---
  const getAccentBg = () => {
    if (accent === "purple") return "bg-[#7C3AED] text-white";
    if (accent === "green") return "bg-[#22C55E] text-black border-black";
    return "bg-[#FACC15] text-black border-black";
  };

  const getAccentBorderClass = () => {
    if (accent === "purple") return "border-[#7C3AED]";
    if (accent === "green") return "border-[#22C55E]";
    return "border-[#FACC15]";
  };

  const getAccentTextClass = () => {
    if (accent === "purple") return "text-[#7C3AED]";
    if (accent === "green") return "text-[#16A34A]";
    return "text-[#D97706]";
  };

  const getAccentShadowClass = () => {
    if (accent === "purple") return "shadow-[6px_6px_0px_#7C3AED]";
    if (accent === "green") return "shadow-[6px_6px_0px_#22C55E]";
    return "shadow-[6px_6px_0px_#FACC15]";
  };

  const getAccentShadowSmallClass = () => {
    if (accent === "purple") return "shadow-[4px_4px_0px_#7C3AED]";
    if (accent === "green") return "shadow-[4px_4px_0px_#22C55E]";
    return "shadow-[4px_4px_0px_#FACC15]";
  };

  const handleJumpToPortfolio = () => {
    setIsPortfolioExpanded(true);
    const targetEl = document.getElementById("portfolio-apps");
    if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#FAF9F6] text-[#000000] font-sans min-h-screen selection:bg-black selection:text-white pb-12 transition-colors duration-300">
      
      {/* --- SCROLL PROGRESS BAR --- */}
      <div className="fixed top-0 left-0 right-0 h-1.5 bg-black/10 z-[100] pointer-events-none">
        <div 
          className={`h-full transition-all duration-75 ${
            accent === "purple" ? "bg-[#7C3AED]" : accent === "green" ? "bg-[#22C55E]" : "bg-[#FACC15]"
          }`}
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* --- NAVBAR --- */}
      <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b-4 border-black transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2 group">
            <div className={`w-8 h-8 border-2 border-black flex items-center justify-center font-black transition-all ${getAccentBg()} shadow-[2px_2px_0px_#000000]`}>
              V
            </div>
            <span className="font-display font-black text-2xl tracking-tighter hover:skew-x-1 transition-transform">
              VECTURA<span className={getAccentTextClass()}>.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 font-mono text-sm">
            <a href="#pilares" className="px-4 py-2 hover:bg-black hover:text-[#FAF9F6] border border-transparent hover:border-black transition-all duration-155">
              / pilares
            </a>
            <a href="#portfolio" className="px-4 py-2 hover:bg-black hover:text-[#FAF9F6] border border-transparent hover:border-black transition-all duration-155">
              / portfólio
            </a>
          </nav>

          {/* Nav Action */}
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5 bg-neutral-100 border-2 border-black p-1 shadow-[2px_2px_0px_rgba(0,0,0,0.15)] rounded-none">
              <button 
                id="accent-purple"
                onClick={() => setAccent("purple")}
                className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-transform ${accent === "purple" ? "bg-[#7C3AED] scale-125 ring-1 ring-black" : "bg-[#7C3AED]/60 hover:scale-110"}`}
                title="Neon Purple"
              />
              <button 
                id="accent-green"
                onClick={() => setAccent("green")}
                className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-transform ${accent === "green" ? "bg-[#22C55E] scale-125 ring-1 ring-black" : "bg-[#22C55E]/60 hover:scale-110"}`}
                title="High-Volt Green"
              />
              <button 
                id="accent-yellow"
                onClick={() => setAccent("yellow")}
                className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-transform ${accent === "yellow" ? "bg-[#FACC15] scale-125 ring-1 ring-black" : "bg-[#FACC15]/60 hover:scale-110"}`}
                title="Volt Yellow"
              />
            </div>
            <a 
              id="nav-cta"
              href="#portfolio" 
              className={`px-4 py-2 font-mono text-xs md:text-sm font-bold border-2 border-black shadow-[3px_3px_0px_#000000] hover:shadow-[1px_1px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center gap-1.5 ${getAccentBg()}`}
            >
              VER PORTFÓLIO <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-8 md:pt-16 gap-8">
        
        {/* --- HERO SECTION --- */}
        <section className="mb-20 md:mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Side: Headline & Copy */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              <div className="inline-flex">
                <span className="font-mono text-xs font-black uppercase tracking-[0.15em] border-2 border-black bg-black text-white px-3 py-1.5 shadow-[2px_2px_0px_rgba(0,0,0,0.15)] flex items-center gap-1.5 italic">
                  <Zap className="w-3.5 h-3.5 fill-current" /> Portfólio Oficial Vectura
                </span>
              </div>

              <motion.h1 
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="font-sans font-[900] text-5xl md:text-7xl lg:text-8xl leading-[1.25] md:leading-[1.15] tracking-tighter uppercase"
              >
                VECTURA<span className="text-black font-black">.</span>
                <br />
                <span className="text-black">
                  <span className="bg-[#7C3AED] text-white px-4 py-1 inline-block border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-200 leading-none">SITES</span> &amp; <span className="bg-[#7C3AED] text-white px-4 py-1 inline-block border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-200 leading-none">APPS</span> <br />
                  DE GESTÃO.
                </span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                className={`text-base md:text-lg font-bold max-w-2xl border-l-4 ${getAccentBorderClass()} pl-4 uppercase text-neutral-900`}
              >
                Projetos reais em sites com sistemas integrados e aplicativos sob medida para vendas, agendamentos e gestão operacional.
              </motion.p>

              {/* Dynamic CTA interaction with accent state */}
              <div className="flex flex-wrap gap-4 mt-4">
                <a 
                  id="hero-cta-main"
                  href="#portfolio"
                  className={`px-8 py-4 text-base md:text-lg font-bold border-4 border-black shadow-[6px_6px_0px_#000000] hover:shadow-[2px_2px_0px_#000000] hover:translate-x-[4px] hover:translate-y-[4px] transition-all flex items-center gap-2 ${getAccentBg()}`}
                >
                  EXPLORAR PORTFÓLIO <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                </a>
                
                <a 
                  id="hero-cta-secondary"
                  href="#pilares"
                  className="px-8 py-4 text-base md:text-lg font-bold border-4 border-black bg-white hover:bg-black hover:text-white shadow-[6px_6px_0px_#000000] hover:shadow-[2px_2px_0px_#000000] hover:translate-x-[4px] hover:translate-y-[4px] transition-all flex items-center gap-2"
                >
                  NOSSOS PILARES <span className="font-mono">/&gt;</span>
                </a>
              </div>

            </div>

            {/* Right Side: Brutalist Portfolio Index Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="border-4 border-black bg-white p-5 md:p-6 shadow-[8px_8px_0px_#000000] relative rounded-sm group min-h-[540px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 border-b-2 border-black pb-4 mb-4 font-mono text-xs">
                    <span className="inline-block w-3.5 h-3.5 rounded-full bg-red-500 border border-black" />
                    <span className="inline-block w-3.5 h-3.5 rounded-full bg-yellow-400 border border-black" />
                    <span className="inline-block w-3.5 h-3.5 rounded-full bg-green-500 border border-black" />
                    <span className="text-neutral-500 font-bold ml-2">vectura-portfolio.sh</span>
                  </div>

                  {/* Portfolio Directory */}
                  <div className="space-y-4 mb-6">
                    <h3 className="font-display font-black text-xl uppercase tracking-tight text-black leading-tight">
                      💻 ÍNDICE DE SITES &amp; APPS
                    </h3>
                    <p className="text-xs text-neutral-700 leading-relaxed font-semibold">
                      Acesse diretamente cada site e aplicativo publicado em produção no nosso acervo.
                    </p>

                    <div className="space-y-2.5">
                      {projects.map((project, index) => (
                        <a
                          key={project.id}
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="border-2 border-black p-3 bg-neutral-50 hover:bg-black hover:text-white transition-colors flex items-center justify-between gap-3 group/item"
                        >
                          <div className="min-w-0">
                            <span className="text-[9px] font-mono font-black text-neutral-400 uppercase block">
                              [ 0{index + 1} / {project.tag} ]
                            </span>
                            <h4 className="font-sans font-black text-xs md:text-sm uppercase truncate">
                              {project.title}
                            </h4>
                          </div>
                          <ExternalLink className="w-4 h-4 shrink-0 text-neutral-500 group-hover/item:text-white transition-colors" />
                        </a>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleJumpToPortfolio}
                      className={`w-full py-2.5 font-mono text-xs font-black uppercase border-2 border-black shadow-[3px_3px_0px_#000000] hover:shadow-[1px_1px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer text-center ${getAccentBg()}`}
                    >
                      Explorar Detalhes dos Projetos →
                    </button>
                  </div>
                </div>

                {/* Bottom Portfolio Summary */}
                <div className="bg-neutral-100 border-2 border-black p-3 text-[10px] text-neutral-800 rounded-xs font-mono flex justify-between items-center mt-2">
                  <span className="font-bold uppercase">Sites &amp; Apps publicados</span>
                  <strong className={`text-xs font-black ${getAccentTextClass()}`}>
                    {projects.length} PROJETOS ATIVOS
                  </strong>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* --- PILARES SERVICES SECTION --- */}
        <section id="pilares" className="mb-24 scroll-mt-24">
          <div className="border-b-4 border-black pb-4 mb-12">
            <div className="text-xs font-black uppercase tracking-[0.2em] mb-3 bg-black text-white inline-block px-2.5 py-1.5 self-start italic shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
              Especialidade Vectura
            </div>
            <h2 className="font-sans font-[900] text-3xl md:text-5xl lg:text-6xl tracking-tight uppercase leading-[0.95] mt-1 text-black">
              SITES &amp; APPS FEITOS PARA OPERAR EM ALTA PERFORMANCE.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Pillar 1: Sites */}
            <div className={`border-4 border-black bg-white p-8 shadow-[6px_6px_0px_#050505] hover:translate-y-[-2px] hover:${getAccentShadowClass()} transition-all duration-200 flex flex-col justify-between rounded-none`}>
              <div>
                <div className="w-14 h-14 border-2 border-black bg-black text-white flex items-center justify-center mb-6 shadow-[3px_3px_0px_#7C3AED] rounded-none font-black">
                  <Globe className="w-7 h-7" />
                </div>
                <h3 className="font-sans font-[900] text-2xl uppercase mb-3 text-black leading-none tracking-tight">
                  1. SITES COM SISTEMA INTEGRADO
                </h3>
                <p className="text-neutral-700 text-sm md:text-base leading-relaxed mb-6 font-bold uppercase text-[11px] tracking-wide">
                  Sites comerciais e portais web completos com área do cliente, carrinho de compras, agendamentos e painel administrativo sincronizado em tempo real com a operação da empresa.
                </p>
              </div>
              <ul className="space-y-2 border-t border-dashed border-neutral-300 pt-6 font-mono text-xs text-neutral-600">
                <li className="flex items-center gap-2 font-bold text-[11px] uppercase">
                  <Check className="w-4 h-4 text-emerald-500 stroke-[3]" /> Vitrine comercial e painel admin unificados
                </li>
                <li className="flex items-center gap-2 font-bold text-[11px] uppercase">
                  <Check className="w-4 h-4 text-emerald-500 stroke-[3]" /> Geração automática de recibos e contratos
                </li>
                <li className="flex items-center gap-2 font-bold text-[11px] uppercase">
                  <Check className="w-4 h-4 text-emerald-500 stroke-[3]" /> Integração direta com WhatsApp e pedidos
                </li>
              </ul>
            </div>

            {/* Pillar 2: Apps */}
            <div className={`border-4 border-black bg-white p-8 shadow-[6px_6px_0px_#050505] hover:translate-y-[-2px] hover:${getAccentShadowClass()} transition-all duration-200 flex flex-col justify-between rounded-none`}>
              <div>
                <div className="w-14 h-14 border-2 border-black bg-black text-white flex items-center justify-center mb-6 shadow-[3px_3px_0px_#22C55E] rounded-none font-black">
                  <Smartphone className="w-7 h-7" />
                </div>
                <h3 className="font-sans font-[900] text-2xl uppercase mb-3 text-black leading-none tracking-tight">
                  2. APLICATIVOS DE GESTÃO
                </h3>
                <p className="text-neutral-700 text-sm md:text-base leading-relaxed mb-6 font-bold uppercase text-[11px] tracking-wide">
                  Aplicativos e painéis operacionais responsivos, desenvolvidos sob medida para controlar estoque, ordens de serviço, ponto eletrônico e fluxos internos com velocidade e precisão.
                </p>
              </div>
              <ul className="space-y-2 border-t border-dashed border-neutral-300 pt-6 font-mono text-xs text-neutral-600">
                <li className="flex items-center gap-2 font-bold text-[11px] uppercase">
                  <Check className="w-4 h-4 text-emerald-500 stroke-[3]" /> Cloud Run &amp; servidor em nuvem estável
                </li>
                <li className="flex items-center gap-2 font-bold text-[11px] uppercase">
                  <Check className="w-4 h-4 text-emerald-500 stroke-[3]" /> Interfaces responsivas focadas em agilidade
                </li>
                <li className="flex items-center gap-2 font-bold text-[11px] uppercase">
                  <Check className="w-4 h-4 text-emerald-500 stroke-[3]" /> Banco de dados sincronizado em tempo real
                </li>
              </ul>
            </div>

          </div>
        </section>

        {/* --- PORTFOLIO & CASES SECTION --- */}
        <section id="portfolio" className="mb-24 scroll-mt-24">
          <div className="border-b-4 border-black pb-4 mb-8">
            <div className="text-xs font-black uppercase tracking-[0.2em] mb-3 bg-black text-white inline-block px-2.5 py-1.5 self-start italic shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
              Portfolio Selecionado
            </div>
            <h2 className="font-sans font-[900] text-3xl md:text-5xl tracking-tight uppercase">
              EXEMPLOS DE PROJETOS E CASES.
            </h2>
          </div>

          <div className="space-y-4">
            {/* Portfolio: Sites & Apps */}
            <div id="portfolio-apps" className="border-4 border-black bg-white shadow-[4px_4px_0px_#000000] overflow-hidden scroll-mt-24">
              <button
                onClick={() => setIsPortfolioExpanded(prev => !prev)}
                className="w-full bg-black text-white p-5 font-display font-black text-left flex justify-between items-center hover:bg-neutral-900 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">💻</span>
                  <span className="tracking-wider uppercase text-sm md:text-base">Portfólio de Sites &amp; Apps ({projects.length})</span>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isPortfolioExpanded ? "rotate-180 text-[#7C3AED]" : "text-white"}`} />
              </button>
              
              <AnimatePresence initial={false}>
                {isPortfolioExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-neutral-50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-t-2 border-black">
                      {projects.map((project) => (
                        <div
                          key={project.id}
                          className={`border-2 border-black bg-white p-5 shadow-[4px_4px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:${getAccentShadowSmallClass()} transition-all flex flex-col justify-between rounded-none`}
                        >
                          <div>
                            <div className="flex justify-between items-center mb-3">
                              <span className="text-[10px] text-neutral-500 font-mono font-bold uppercase tracking-wider bg-neutral-100 px-2 py-0.5 border border-neutral-300">
                                {project.client}
                              </span>
                              <span className="text-[9px] font-mono text-neutral-400 font-bold uppercase">{project.tag}</span>
                            </div>

                            <h3 className="font-sans font-[900] text-lg uppercase mb-1.5 tracking-tight leading-tight text-black">
                              {project.title}
                            </h3>
                            <p className="text-neutral-600 text-[11px] mb-4 font-semibold uppercase tracking-wide leading-relaxed line-clamp-3">
                              {project.description}
                            </p>

                            <div className="bg-neutral-50 border border-black p-2.5 font-mono mb-4 text-center">
                              <span className="text-[9px] text-neutral-500 block uppercase font-bold leading-none mb-1">{project.metricLabel}</span>
                              <strong className={`text-base font-black ${getAccentTextClass()}`}>{project.metricValue}</strong>
                            </div>
                          </div>

                          <a
                            id={`live-case-link-${project.id}`}
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className={`w-full py-2.5 font-bold border-2 border-black text-[11px] font-mono tracking-wider uppercase transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer ${getAccentBg()} shadow-[3px_3px_0px_#000000] hover:shadow-[0px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px]`}
                          >
                            Acessar Case <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

          {/* Interactive Modal simulation for Cases */}
          <AnimatePresence>
            {selectedProject && (
              <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <motion.div 
                  initial={{ opacity: 0, y: 50, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 50, scale: 0.95 }}
                  className="bg-[#FAF9F6] border-4 border-black p-6 md:p-8 max-w-2xl w-full shadow-[8px_8px_0px_#000000] relative rounded-xs"
                >
                  <button 
                    id="close-modal-btn"
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 bg-white border-2 border-black w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  <div className="flex gap-2 items-center mb-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#7C3AED] font-black">
                      [ CASO ATIVO ]
                    </span>
                    <span className="text-xs text-neutral-400">•</span>
                    <span className="font-mono text-xs uppercase text-neutral-600 font-bold">
                      {selectedProject.client}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-3xl md:text-4xl uppercase mb-3 text-black">
                    {selectedProject.title}
                  </h3>

                  <p className="text-base text-neutral-800 font-medium mb-6 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="border-2 border-black bg-white p-4">
                      <span className="font-mono text-xs text-neutral-400 uppercase font-black">{selectedProject.metricLabel}</span>
                      <p className="text-2xl font-black text-black">{selectedProject.metricValue}</p>
                    </div>
                    <div className="border-2 border-black bg-white p-4">
                      <span className="font-mono text-xs text-neutral-400 uppercase font-black">Nota Técnica</span>
                      <p className="text-sm font-mono mt-1 font-bold text-neutral-700">{selectedProject.accentText}</p>
                    </div>
                  </div>

                  {/* Mock live panel widget inside modal */}
                  <div className="border-2 border-black bg-black text-[#58A6FF] font-mono p-4 mb-6 rounded-xs text-xs">
                    <div className="flex justify-between items-center text-[10px] text-neutral-400 border-b border-neutral-800 pb-2 mb-3">
                      <span>{selectedProject.mockUI.title}</span>
                      <span className="text-[#66FF66]">{selectedProject.mockUI.status}</span>
                    </div>

                    <div className="space-y-2 mb-4 text-[#F0F6FC]">
                      <p className="text-[11px] text-neutral-400 font-bold uppercase">&gt; CONTROLE OPERACIONAL SIMULADO:</p>
                      <div className="bg-neutral-900 p-2.5 border border-neutral-800 flex justify-between items-center">
                        <span>Fator de Conversão de Cliques</span>
                        <span className="text-green-400 font-black">+14.2%</span>
                      </div>
                      <div className="bg-neutral-900 p-2.5 border border-neutral-800 flex justify-between items-center">
                        <span>Tempo de Carga do Site (FCP)</span>
                        <span className="text-green-400 font-black">350ms</span>
                      </div>
                    </div>

                    {/* Open real portfolio link */}
                    <a
                      id="modal-interactive-action"
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-[#1F6FEB] hover:bg-[#388BFD] text-white py-2.5 font-bold font-sans tracking-wide uppercase transition-colors rounded-xs border border-blue-900 text-center block"
                    >
                      {selectedProject.mockUI.actionLabel}
                    </a>
                  </div>

                  <div className="flex items-center justify-between border-t-2 border-slate-200 pt-5">
                    <span className="text-xs text-neutral-500 font-mono">ID: {selectedProject.id}</span>
                    <a
                      id="modal-wh-redirect"
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`px-5 py-2.5 font-bold border-2 border-black shadow-[3px_3px_0px_#000000] hover:shadow-[1px_1px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center gap-1.5 ${getAccentBg()}`}
                    >
                      Acessar Projeto <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                </motion.div>
              </div>
            )}
          </AnimatePresence>

      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t-4 border-black bg-white pt-12 pb-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          
          <div className="md:col-span-6 flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2">
              <div className={`w-8 h-8 border-2 border-black flex items-center justify-center font-black transition-all ${getAccentBg()} shadow-[2px_2px_0px_#000000]`}>
                V
              </div>
              <span className="font-display font-black text-xl tracking-tighter uppercase text-black">
                VECTURA<span className={getAccentTextClass()}>.</span>
              </span>
            </a>
            <p className="text-neutral-600 text-xs font-semibold leading-relaxed max-w-sm">
              Desenvolvimento de sites com sistemas integrados e aplicativos de gestão de alta performance sob medida.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3 font-mono text-xs text-neutral-800">
            <strong className="text-black uppercase tracking-wider font-extrabold">// LINKS DO SITE</strong>
            <a href="#pilares" className="hover:underline">/ pilares-de-entrega</a>
            <a href="#portfolio" className="hover:underline">/ portfolio-exemplos</a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3 font-mono text-xs text-neutral-800">
            <strong className="text-black uppercase tracking-wider font-extrabold">// PRESENÇA DIGITAL</strong>
            <span className="text-neutral-500">vectura.app@gmail.com</span>
            <div className="flex gap-2.5 mt-2">
              <a 
                id="footer-instagram"
                href="https://instagram.com/vectura.app" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 border-2 border-black text-black bg-white flex items-center justify-center hover:bg-black hover:text-white hover:translate-y-[-2px] hover:shadow-[2px_2px_0px_#000000] transition-all rounded-xs"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                id="footer-whatsapp"
                href="https://wa.me/5585986828425" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 border-2 border-black text-black bg-white flex items-center justify-center hover:bg-black hover:text-white hover:translate-y-[-2px] hover:shadow-[2px_2px_0px_#000000] transition-all rounded-xs"
                title="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t-2 border-black flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-neutral-500 gap-4">
          <span>
            © {new Date().getFullYear()} VECTURA DIGITAL S/A. TODOS OS DIREITOS RESERVADOS.
          </span>
          <div className="flex gap-4">
            <span className="font-bold text-black border-r-2 border-black pr-4 uppercase">Brutalist Grid v1.0.0</span>
            <span>POLÍTICA DE PRIVACIDADE</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
