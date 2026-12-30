import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Mic, MicOff, RotateCcw } from "lucide-react";
import {
  PortfolioProject,
  buildWhatsAppUrl,
  matchPortfolioProject
} from "../data/projects";
import { TiltGlassCard } from "./TiltGlassCard";

interface PromptMatcherProps {
  onOpenDetails: (project: PortfolioProject) => void;
}

interface RedirectFlow {
  type: "match" | "whatsapp";
  message: string;
  subtitle?: string;
  targetUrl: string;
  project?: PortfolioProject;
  durationMs: number;
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionResultItem;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function PromptMatcher({ onOpenDetails }: PromptMatcherProps) {
  const [query, setQuery] = useState("");
  const [flow, setFlow] = useState<RedirectFlow | null>(null);
  const [completed, setCompleted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceHint, setVoiceHint] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const redirectTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const baseTextRef = useRef<string>("");
  const hintTimerRef = useRef<number | null>(null);

  const clearHintTimer = () => {
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
  };

  const showTemporaryHint = (message: string) => {
    clearHintTimer();
    setVoiceHint(message);
    hintTimerRef.current = window.setTimeout(() => {
      setVoiceHint(null);
      hintTimerRef.current = null;
    }, 5200);
  };

  const stopListening = () => {
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    if (recognition) {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      try {
        recognition.stop();
      } catch {
        // Ignore stop errors if already ended
      }
    }
    setIsListening(false);
  };

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
      clearHintTimer();
      stopListening();
    };
  }, []);

  const clearTimer = () => {
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  };

  const handleToggleVoice = () => {
    if (flow && !completed) return;

    if (isListening) {
      stopListening();
      return;
    }

    // Focus textarea synchronously inside user gesture so mobile opens the keyboard
    textareaRef.current?.focus();

    if (flow && completed) {
      clearTimer();
      setFlow(null);
      setCompleted(false);
    }

    clearHintTimer();
    setVoiceHint(null);

    const RecognitionCtor = getSpeechRecognitionCtor();
    if (!RecognitionCtor) {
      showTemporaryHint("Toque no ícone de microfone do teclado do dispositivo para ditar.");
      return;
    }

    baseTextRef.current = query.trim();

    try {
      const recognition = new RecognitionCtor();
      recognition.lang = "pt-BR";
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let finalPart = "";
        let interimPart = "";
        for (let i = 0; i < event.results.length; i += 1) {
          const result = event.results[i];
          const transcript = result[0]?.transcript ?? "";
          if (result.isFinal) {
            finalPart += transcript;
          } else {
            interimPart += transcript;
          }
        }
        const combined = [baseTextRef.current, `${finalPart}${interimPart}`.trim()]
          .filter(Boolean)
          .join(" ");
        setQuery(combined);
      };

      recognition.onerror = (event) => {
        stopListening();
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          showTemporaryHint(
            "Permita o microfone ou use o ícone de voz do teclado do celular."
          );
        } else if (event.error !== "aborted") {
          showTemporaryHint(
            "Toque no ícone de microfone do teclado do dispositivo para ditar."
          );
        }
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      stopListening();
      showTemporaryHint("Toque no ícone de microfone do teclado do dispositivo para ditar.");
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    stopListening();
    clearHintTimer();
    setVoiceHint(null);

    const cleaned = query.trim();
    if (!cleaned) {
      textareaRef.current?.focus();
      return;
    }

    clearTimer();
    setCompleted(false);

    const matched = matchPortfolioProject(cleaned);

    const nextFlow: RedirectFlow = matched.exactMatchFound
      ? {
          type: "match",
          message: "Temos um exemplo de app ideal",
          subtitle: matched.primary.title,
          targetUrl: matched.primary.link,
          project: matched.primary,
          durationMs: 2200
        }
      : {
          type: "whatsapp",
          message:
            "Estamos enviando seu pedido para nossa equipe. Enviaremos seu app completo em até 24 horas.",
          targetUrl: buildWhatsAppUrl(
            `Olá, quero que meu app seja feito em até um dia.\n\nDescrição do app: ${cleaned}`
          ),
          durationMs: 2800
        };

    setFlow(nextFlow);

    redirectTimerRef.current = window.setTimeout(() => {
      setCompleted(true);
      redirectTimerRef.current = null;
      try {
        window.location.assign(nextFlow.targetUrl);
      } catch {
        // Fallback link remains visible below if navigation is restricted by iframe
      }
    }, nextFlow.durationMs);
  };

  const handleReset = () => {
    stopListening();
    clearTimer();
    clearHintTimer();
    setVoiceHint(null);
    setFlow(null);
    setCompleted(false);
    setQuery("");
    window.setTimeout(() => textareaRef.current?.focus(), 60);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(event as unknown as React.FormEvent);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Full-field glass composer with translucent mic button beside the white arrow submit button */}
      <TiltGlassCard variant="composer" maxTilt={1.6} className="p-0">
        <form onSubmit={handleSubmit} className="relative">
          <label htmlFor="app-idea-input" className="sr-only">
            Descreva sua ideia
          </label>
          <textarea
            ref={textareaRef}
            id="app-idea-input"
            rows={4}
            value={query}
            disabled={Boolean(flow && !completed)}
            onChange={(event) => {
              setQuery(event.target.value);
              if (flow && completed) {
                clearTimer();
                setFlow(null);
                setCompleted(false);
              }
            }}
            onKeyDown={handleKeyDown}
            placeholder="Descreva sua ideia..."
            className="block w-full min-h-[148px] sm:min-h-[164px] resize-none bg-transparent pl-6 pr-6 pt-5 pb-[72px] text-left text-base sm:text-lg text-[#F5F5F7] placeholder:text-zinc-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400/40 rounded-[28px] leading-relaxed disabled:opacity-70 transition-opacity"
          />

          <div className="absolute right-4 bottom-4 flex items-center gap-2">
            <button
              type="button"
              id="voice-dictation-btn"
              aria-label={isListening ? "Parar ditado por voz" : "Ditar ideia por voz"}
              aria-pressed={isListening}
              disabled={Boolean(flow && !completed)}
              onClick={handleToggleVoice}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-35 disabled:hover:scale-100 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${
                isListening
                  ? "border border-violet-400/70 bg-violet-500/30 text-violet-100 shadow-[0_0_24px_rgba(139,92,246,0.5)] animate-pulse"
                  : "border border-white/[0.22] bg-white/[0.16] text-white/90 hover:bg-white/[0.24] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
              }`}
            >
              {isListening ? (
                <MicOff className="h-[18px] w-[18px]" strokeWidth={2} />
              ) : (
                <Mic className="h-[18px] w-[18px]" strokeWidth={2} />
              )}
            </button>

            <button
              type="submit"
              id="find-app-match-btn"
              aria-label="Enviar ideia"
              disabled={!query.trim() || Boolean(flow && !completed)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#000000] transition-all duration-200 hover:scale-105 hover:shadow-[0_0_28px_rgba(196,181,253,0.45)] active:scale-95 disabled:opacity-35 disabled:hover:scale-100 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </form>
      </TiltGlassCard>

      <AnimatePresence>
        {(isListening || voiceHint) && !flow && (
          <motion.p
            key={isListening ? "listening" : voiceHint}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            aria-live="polite"
            className="mt-3 text-center text-xs text-zinc-400"
          >
            {isListening ? (
              <span className="inline-flex items-center gap-2 text-violet-300">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                Ouvindo... fale sua ideia.
              </span>
            ) : (
              voiceHint
            )}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Smooth loading message + animated progress bar + automatic redirect */}
      <AnimatePresence mode="wait">
        {flow && (
          <motion.div
            key={`${flow.type}-${flow.targetUrl}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 px-2 sm:px-4"
            aria-live="polite"
          >
            <div className="flex flex-col items-center text-center gap-2 mb-4">
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-base sm:text-lg font-medium text-white leading-snug max-w-xl"
              >
                {flow.message}
              </motion.p>

              {flow.subtitle && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.14 }}
                  className="text-xs sm:text-sm text-violet-300"
                >
                  {flow.subtitle}
                </motion.span>
              )}
            </div>

            {/* Smooth compositor-only progress bar */}
            <div className="relative mx-auto h-1.5 w-full max-w-md overflow-hidden rounded-full bg-white/[0.10]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: flow.durationMs / 1000,
                  ease: [0.22, 1, 0.36, 1]
                }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-violet-400 via-white to-violet-300 shadow-[0_0_20px_rgba(196,181,253,0.75)]"
              />
            </div>

            {/* Post-completion direct actions in case browser/preview restricts auto-redirect */}
            <AnimatePresence>
              {completed && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 flex flex-wrap items-center justify-center gap-3"
                >
                  <a
                    href={flow.targetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-black transition-all duration-200 hover:shadow-[0_0_24px_rgba(196,181,253,0.4)] whitespace-nowrap"
                  >
                    {flow.type === "match" ? "Abrir exemplo" : "Abrir WhatsApp"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {flow.project && (
                    <button
                      type="button"
                      onClick={() => onOpenDetails(flow.project!)}
                      className="glass-chip rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Detalhes
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Nova ideia
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
