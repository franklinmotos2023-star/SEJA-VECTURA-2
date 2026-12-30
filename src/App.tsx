import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  Clock,
  Instagram,
  Package,
  Phone,
  ShoppingBag,
  Wrench
} from "lucide-react";
import {
  INSTAGRAM_URL,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  buildWhatsAppUrl
} from "./data/projects";
import { PromptMatcher } from "./components/PromptMatcher";
import { TiltGlassCard } from "./components/TiltGlassCard";
import { ProjectModal } from "./components/ProjectModal";
import { VecturaLogo } from "./components/VecturaLogo";

const PROJECT_ICONS: Record<string, typeof ShoppingBag> = {
  "pro-1": ShoppingBag,
  "pro-2": Wrench,
  "pro-2-b": CalendarCheck,
  "pro-2-c": Package,
  "pro-3": Clock
};

function splitProjectTitle(title: string): { prefix: string; subject: string } {
  const match = title.match(/^(Site\/App\s+(?:de|com|para)\s+)(.+)$/i);
  if (!match) return { prefix: "", subject: title };
  return { prefix: match[1], subject: match[2] };
}

const DELIVERY_STEPS = [
  {
    number: "01",
    title: "Conte o que você precisa",
    description:
      "Descreva em poucas palavras como imagina seu site ou aplicativo."
  },
  {
    number: "02",
    title: "Em andamento",
    description:
      "Alinhamento para personalizar o site/app do seu jeito."
  },
  {
    number: "03",
    title: "Pronto em até 1 dia",
    description:
      "Personalizamos com sua marca e entregamos tudo no ar."
  }
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const generalWhatsAppUrl = buildWhatsAppUrl(
    "Olá! Vi o portfólio da Vectura e quero um site ou app personalizado em até 1 dia."
  );

  return (
    <div className="bg-[#000000] text-[#F5F5F7] selection:bg-violet-400/30 selection:text-white overflow-x-clip">
      {/* Page 1: Full-viewport Vectura Hero + Prompt Composer */}
      <section className="relative min-h-[100dvh] w-full snap-start flex flex-col justify-between px-4 sm:px-6 lg:px-8">
        <header className="pt-7 pb-2 flex justify-center">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/40 rounded-full px-3 py-1"
          >
            <VecturaLogo
              size={20}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-base font-bold tracking-[0.14em] uppercase text-white">
              Vectura
            </span>
          </a>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center py-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center mb-8"
          >
            <h1 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.04em] text-white">
              Crie seu site/app em
              <br />
              minutos,{" "}
              <span className="violet-shimmer-text whitespace-nowrap">de graça.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <PromptMatcher onOpenDetails={setSelectedProject} />
          </motion.div>
        </div>

        <div className="pb-6 flex justify-center">
          <a
            href="#projetos"
            aria-label="Ver portfólio"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-500 hover:text-white transition-colors"
          >
            <ChevronDown className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Page 2: Full-viewport Minimalist Uniform Portfolio Grid */}
      <section
        id="projetos"
        className="relative min-h-[100dvh] w-full snap-start flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-16 border-t border-white/[0.06]"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="text-center mb-8 sm:mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white">
              Portfólio
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5">
            {PORTFOLIO_PROJECTS.map((project) => {
              const ThemeIcon = PROJECT_ICONS[project.id] ?? ShoppingBag;
              return (
              <div key={project.id} className="h-full">
              <TiltGlassCard
                maxTilt={3.2}
                className="h-full p-3.5 group"
              >
                <div className="flex h-full flex-row items-center gap-3.5 sm:flex-col sm:items-stretch sm:gap-0">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Abrir detalhes de ${project.title}`}
                    className="sm:hidden flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] border border-violet-400/25 bg-violet-500/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_0_20px_-6px_rgba(139,92,246,0.45)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50"
                  >
                    <ThemeIcon
                      className="h-5 w-5 violet-shimmer-icon"
                      strokeWidth={1.9}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Abrir detalhes de ${project.title}`}
                    className="relative hidden sm:block w-full aspect-[4/3] overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#000000] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50"
                  >
                    {!imageErrors[project.id] ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImageErrors((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 via-[#0d0b14] to-black p-4">
                        <span className="font-display text-sm font-semibold text-white text-center">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </button>

                  <div className="flex flex-1 min-w-0 flex-col sm:pt-4 sm:px-1">
                    {(() => {
                      const { prefix, subject } = splitProjectTitle(project.title);
                      return (
                        <h3 className="font-display text-[15px] sm:text-base font-semibold tracking-tight text-white leading-snug">
                          {prefix && (
                            <span className="font-light text-zinc-300/90">{prefix}</span>
                          )}
                          <span>{subject}</span>
                        </h3>
                      );
                    })()}

                    <div className="mt-1.5 sm:mt-auto sm:pt-4 flex items-center justify-start sm:justify-between gap-4 sm:gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-zinc-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Detalhes
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Olá! Quero criar um ${project.title} personalizado como o exemplo do portfólio da Vectura.`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-white hover:text-violet-300 transition-colors whitespace-nowrap"
                      >
                        Criar agora
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltGlassCard>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Page 3: Full-viewport Process + Final CTA + Minimal Footer */}
      <section
        id="contato"
        className="relative min-h-[100dvh] w-full snap-start flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-16 border-t border-white/[0.06]"
      >
        <div className="flex-1 mx-auto w-full max-w-5xl flex flex-col justify-center gap-14 sm:gap-16 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
            {DELIVERY_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col items-center gap-2.5">
                <span className="font-mono text-xs text-violet-300/80 tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <TiltGlassCard
            variant="highlight"
            maxTilt={2}
            className="px-6 py-12 sm:px-12 sm:py-14 text-center"
          >
            <div className="mx-auto max-w-xl flex flex-col items-center gap-5">
              <VecturaLogo size={32} />
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white">
                Pronto para lançar o seu?
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Seu site ou app personalizado pronto em até 1 dia.
              </p>

              <div className="mt-2 flex items-center justify-center">
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm sm:text-base font-semibold text-black transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(196,181,253,0.45)] whitespace-nowrap shrink-0"
                >
                  Criar meu app em até 24h
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </TiltGlassCard>
        </div>

        <footer className="mx-auto w-full max-w-7xl border-t border-white/[0.08] py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div className="flex items-center gap-3">
            <VecturaLogo size={16} />
            <span className="font-display font-bold tracking-[0.12em] uppercase text-xs text-white">
              Vectura
            </span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram da Vectura"
              className="hover:text-white transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp da Vectura"
              className="hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </footer>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
