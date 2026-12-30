import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, X } from "lucide-react";
import { PortfolioProject, buildWhatsAppUrl } from "../data/projects";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    setImageFailed(false);
    setVideoReady(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xl p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[32px] p-5 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px glass-specular-line"
            />

            <button
              type="button"
              id="close-project-modal"
              aria-label="Fechar detalhes"
              onClick={onClose}
              className="glass-chip absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col gap-6">
              <div
                className={`${
                  project.video
                    ? project.videoBg === "light"
                      ? "aspect-video bg-[#F2F2ED]"
                      : "aspect-video bg-[#000000]"
                    : "aspect-[16/10] bg-[#0B0B10]"
                } relative w-full overflow-hidden rounded-2xl border border-white/[0.12]`}
              >
                {project.video && !imageFailed ? (
                  <video
                    key={project.video}
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-label={project.imageAlt}
                    onLoadedData={() => setVideoReady(true)}
                    onCanPlay={() => setVideoReady(true)}
                    onError={() => setImageFailed(true)}
                    className={`h-full w-full object-contain transition-opacity duration-200 ${
                      videoReady ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ) : !imageFailed ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 via-[#0d0b14] to-black p-6">
                    <span className="font-display text-2xl font-semibold text-white">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span>{project.groupLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.segment}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-violet-300 tabular-nums">
                    {project.outcomeLabel}: {project.outcomeValue}
                  </span>
                </div>

                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white"
                >
                  {project.title}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                  {project.fullDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
                {project.features.map((feature, index) => (
                  <div key={feature} className="flex items-baseline gap-2.5 text-sm text-zinc-300">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{index + 1}
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-300">
                  <Clock className="h-4 w-4 text-violet-300 shrink-0" />
                  <span>Versão personalizada pronta em até 1 dia.</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-chip inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0"
                  >
                    Ver ao vivo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Vi o ${project.title} no portfólio e quero uma versão personalizada em até 1 dia.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F5F5F7] px-5 py-2.5 text-sm font-semibold text-[#050507] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Solicitar agora
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
