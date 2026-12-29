import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Loader2,
  Mic,
  RotateCcw,
  Square
} from "lucide-react";
import {
  PortfolioProject,
  MatchResult,
  buildWhatsAppUrl,
  matchPortfolioProject
} from "../data/projects";
import { TiltGlassCard } from "./TiltGlassCard";

interface PromptMatcherProps {
  onOpenDetails: (project: PortfolioProject) => void;
}

const MAX_RECORDING_MS = 45000;

function pickSupportedMimeType(): string {
  if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
    return "";
  }
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
    "audio/ogg"
  ];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Falha ao ler áudio gravado."));
        return;
      }
      const commaIndex = reader.result.indexOf(",");
      resolve(commaIndex >= 0 ? reader.result.slice(commaIndex + 1) : reader.result);
    };
    reader.onerror = () => reject(new Error("Falha ao ler áudio gravado."));
    reader.readAsDataURL(blob);
  });
}

export function PromptMatcher({ onOpenDetails }: PromptMatcherProps) {
  const [query, setQuery] = useState("");
  const [voiceState, setVoiceState] = useState<"idle" | "recording" | "transcribing">("idle");
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [activeQuery, setActiveQuery] = useState("");
  const [imageErrorId, setImageErrorId] = useState<Record<string, boolean>>({});

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const maxTimerRef = useRef<number | null>(null);
  const cancelledRef = useRef(false);

  const isRecording = voiceState === "recording";
  const isTranscribing = voiceState === "transcribing";

  const releaseStream = () => {
    if (maxTimerRef.current !== null) {
      window.clearTimeout(maxTimerRef.current);
      maxTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore cleanup errors
        }
      }
      releaseStream();
    };
  }, []);

  const uploadForTranscription = async (audioBlob: Blob, mimeType: string) => {
    if (audioBlob.size < 400) {
      setVoiceState("idle");
      setSpeechError("Áudio muito curto. Fale sua ideia por pelo menos 1 segundo.");
      return;
    }

    setVoiceState("transcribing");
    setSpeechError(null);

    try {
      const audioBase64 = await blobToBase64(audioBlob);
      const response = await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audioBase64,
          mimeType: mimeType || audioBlob.type || "audio/webm"
        })
      });

      const payload = (await response.json().catch(() => ({}))) as {
        text?: string;
        error?: string;
      };

      if (!response.ok || !payload.text) {
        setSpeechError(
          payload.error || "Não foi possível transcrever o áudio. Tente novamente ou digite."
        );
        return;
      }

      const transcribed = payload.text.trim();
      setQuery((prev) => {
        const current = prev.trim();
        return current ? `${current} ${transcribed}` : transcribed;
      });
      textareaRef.current?.focus();
    } catch {
      setSpeechError("Sem conexão com o servidor de transcrição. Tente novamente ou digite.");
    } finally {
      setVoiceState("idle");
    }
  };

  const stopRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      try {
        recorder.stop();
      } catch {
        releaseStream();
        setVoiceState("idle");
      }
    } else {
      releaseStream();
      setVoiceState("idle");
    }
  };

  const startRecording = async () => {
    setSpeechError(null);
    cancelledRef.current = false;

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setSpeechError(
        "Gravação de áudio não suportada neste navegador. Digite sua ideia no campo acima."
      );
      textareaRef.current?.focus();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (cancelledRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      chunksRef.current = [];

      const mimeType = pickSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const finalMime = recorder.mimeType || mimeType || "audio/webm";
        const recordedChunks = chunksRef.current;
        chunksRef.current = [];
        mediaRecorderRef.current = null;
        releaseStream();

        if (cancelledRef.current) return;
        const blob = new Blob(recordedChunks, { type: finalMime });
        void uploadForTranscription(blob, finalMime);
      };

      recorder.onerror = () => {
        mediaRecorderRef.current = null;
        releaseStream();
        setVoiceState("idle");
        setSpeechError("Erro durante a gravação do áudio. Tente novamente.");
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setVoiceState("recording");

      maxTimerRef.current = window.setTimeout(() => {
        stopRecording();
      }, MAX_RECORDING_MS);
    } catch (err) {
      releaseStream();
      setVoiceState("idle");
      const errorName = err instanceof Error ? err.name : "";
      if (errorName === "NotAllowedError" || errorName === "PermissionDeniedError") {
        setSpeechError(
          "Permissão do microfone bloqueada. Libere o microfone no navegador e tente novamente."
        );
      } else if (errorName === "NotFoundError" || errorName === "DevicesNotFoundError") {
        setSpeechError("Nenhum microfone encontrado neste dispositivo.");
      } else {
        setSpeechError(
          "Não foi possível acessar o microfone. Abra o app fora da prévia ou digite sua ideia."
        );
      }
    }
  };

  const handleToggleVoice = () => {
    if (isTranscribing) return;
    if (isRecording) {
      stopRecording();
    } else {
      void startRecording();
    }
  };

  const runMatch = (text: string) => {
    const cleaned = text.trim();
    if (!cleaned) {
      textareaRef.current?.focus();
      return;
    }
    if (isRecording) {
      cancelledRef.current = true;
      stopRecording();
    }
    setSpeechError(null);
    setActiveQuery(cleaned);
    setResult(matchPortfolioProject(cleaned));
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 120);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    runMatch(query);
  };

  const handleSelectAlternative = (project: PortfolioProject) => {
    if (!result) return;
    const pool = [result.primary, ...result.alternatives].filter((p) => p.id !== project.id);
    setResult({
      primary: project,
      alternatives: pool,
      reason: project.reasonTemplate,
      exactMatchFound: true
    });
  };

  const handleReset = () => {
    setResult(null);
    setActiveQuery("");
    setQuery("");
    setSpeechError(null);
    window.setTimeout(() => textareaRef.current?.focus(), 60);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      runMatch(query);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Minimalist centered glass composer with left-aligned placeholder */}
      <TiltGlassCard variant="composer" maxTilt={1.8} className="p-4 sm:p-5">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <label htmlFor="app-idea-input" className="sr-only">
              Descreva sua ideia
            </label>
            <textarea
              ref={textareaRef}
              id="app-idea-input"
              rows={3}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                if (speechError) setSpeechError(null);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Descreva sua ideia..."
              className="w-full resize-none rounded-2xl bg-black/60 px-5 py-4 text-left text-base sm:text-lg text-[#F5F5F7] placeholder:text-zinc-500 border border-white/[0.08] focus:border-violet-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/30 transition-colors leading-relaxed"
            />
            {isRecording && (
              <div
                aria-live="polite"
                className="pointer-events-none absolute right-4 top-4 flex items-center gap-1"
              >
                <span className="inline-block h-3.5 w-0.5 rounded-full bg-violet-300 voice-bar" />
                <span className="inline-block h-3.5 w-0.5 rounded-full bg-violet-300 voice-bar voice-bar-delay-1" />
                <span className="inline-block h-3.5 w-0.5 rounded-full bg-violet-300 voice-bar voice-bar-delay-2" />
                <span className="inline-block h-3.5 w-0.5 rounded-full bg-violet-300 voice-bar voice-bar-delay-3" />
              </div>
            )}
          </div>

          {/* Strictly only: "Falar ideia" button + white circle arrow submit button */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              id="voice-transcribe-btn"
              onClick={handleToggleVoice}
              disabled={isTranscribing}
              aria-pressed={isRecording}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50 ${
                isRecording
                  ? "bg-violet-500/25 text-violet-100 border border-violet-300/60 shadow-[0_0_24px_rgba(139,92,246,0.4)]"
                  : isTranscribing
                    ? "bg-white/10 text-zinc-200 border border-white/20"
                    : "glass-chip text-[#F5F5F7]"
              }`}
            >
              {isRecording ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Parar
                </>
              ) : isTranscribing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Transcrevendo...
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4" />
                  Falar ideia
                </>
              )}
            </button>

            <button
              type="submit"
              id="find-app-match-btn"
              aria-label="Ver modelo ideal"
              disabled={!query.trim() || isTranscribing}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#000000] transition-all duration-200 hover:scale-105 hover:shadow-[0_0_28px_rgba(196,181,253,0.4)] active:scale-95 disabled:opacity-35 disabled:hover:scale-100 disabled:cursor-not-allowed shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </form>
      </TiltGlassCard>

      {speechError && (
        <p role="alert" className="mt-3 text-center text-xs text-violet-200/90 px-2">
          {speechError}
        </p>
      )}

      {/* Matched Portfolio Result + 1-Day Delivery Promise */}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            ref={resultRef}
            key={result.primary.id}
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 w-full text-left"
          >
            <TiltGlassCard variant="highlight" maxTilt={2} className="p-5 sm:p-6">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-4 border-b border-white/[0.10]">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F5F7]">
                    <Clock className="h-4 w-4 text-violet-300 shrink-0" />
                    <span>
                      <strong className="font-semibold text-white">Em até 1 dia</strong>, seu site ou app personalizado estará pronto.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Nova ideia
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-5">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/[0.12] bg-[#000000]">
                      {!imageErrorId[result.primary.id] ? (
                        <img
                          src={result.primary.image}
                          alt={result.primary.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImageErrorId((prev) => ({
                              ...prev,
                              [result.primary.id]: true
                            }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-4 text-center bg-gradient-to-br from-zinc-900 via-[#0d0b14] to-black">
                          <span className="font-display text-sm font-semibold text-white">
                            {result.primary.title}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="sm:col-span-7 flex flex-col gap-3">
                    <span className="text-xs text-violet-300 font-medium">
                      {result.exactMatchFound ? "Modelo mais próximo" : "Base recomendada"}
                    </span>

                    <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {result.primary.title}
                    </h2>

                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {result.reason}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <a
                        href={buildWhatsAppUrl(
                          `Olá! Quero criar meu ${result.primary.title} em até 1 dia.\n\nMinha ideia: "${activeQuery}"`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-black transition-all duration-200 hover:shadow-[0_0_24px_rgba(196,181,253,0.35)] whitespace-nowrap shrink-0"
                      >
                        Quero em 1 dia
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <a
                        href={result.primary.link}
                        target="_blank"
                        rel="noreferrer"
                        className="glass-chip inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        Ver exemplo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onOpenDetails(result.primary)}
                        className="px-2 py-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Detalhes
                      </button>
                    </div>
                  </div>
                </div>

                {result.alternatives.length > 0 && (
                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
                    <span className="text-xs text-zinc-500 mr-1">
                      Outras opções:
                    </span>
                    {result.alternatives.map((alt) => (
                      <button
                        key={alt.id}
                        type="button"
                        onClick={() => handleSelectAlternative(alt)}
                        className="glass-chip rounded-full px-3 py-1 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {alt.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </TiltGlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
