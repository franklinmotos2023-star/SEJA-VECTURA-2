import { GoogleGenAI } from "@google/genai";

const ALLOWED_AUDIO_MIME_TYPES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/aac",
  "audio/x-m4a",
  "audio/m4a",
  "audio/flac"
]);

const MAX_BASE64_LENGTH = 18 * 1024 * 1024; // ~13.5 MB decoded audio

let cachedAudioAi: GoogleGenAI | null = null;
let cachedKey: string | undefined;

function getAudioAi(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new HttpError(
      500,
      "Chave da API de transcrição não configurada no servidor."
    );
  }
  if (!cachedAudioAi || cachedKey !== apiKey) {
    cachedKey = apiKey;
    cachedAudioAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return cachedAudioAi;
}

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function normalizeAudioMimeType(rawMime: unknown): string {
  if (typeof rawMime !== "string") return "audio/webm";
  const base = rawMime.split(";")[0]?.trim().toLowerCase() ?? "";
  if (base === "audio/x-m4a" || base === "audio/m4a") return "audio/mp4";
  if (base === "audio/x-wav") return "audio/wav";
  if (ALLOWED_AUDIO_MIME_TYPES.has(base)) return base;
  return "audio/webm";
}

export async function transcribeAudioPayload(body: {
  audioBase64?: unknown;
  mimeType?: unknown;
}): Promise<string> {
  const rawAudio = body?.audioBase64;
  if (typeof rawAudio !== "string" || rawAudio.trim().length === 0) {
    throw new HttpError(400, "Nenhum áudio recebido para transcrição.");
  }

  const cleanBase64 = rawAudio.includes(",")
    ? rawAudio.split(",").pop()?.trim() ?? ""
    : rawAudio.trim();

  if (!cleanBase64 || cleanBase64.length > MAX_BASE64_LENGTH) {
    throw new HttpError(400, "Áudio vazio ou grande demais. Grave um trecho mais curto.");
  }

  const mimeType = normalizeAudioMimeType(body?.mimeType);
  const audioAi = getAudioAi();

  try {
    const interaction = await audioAi.interactions.create({
      model: "gemini-3.5-transcribe",
      input: [
        {
          type: "audio",
          data: cleanBase64,
          mime_type: mimeType
        },
        {
          type: "text",
          text: "Transcreva fielmente em português brasileiro apenas o que foi falado neste áudio. Retorne somente o texto transcrito, sem comentários, sem aspas e sem formatação extra."
        }
      ],
      store: false
    });

    const text = (interaction.output_text ?? "").trim();
    if (!text) {
      throw new HttpError(
        422,
        "Não foi possível entender a fala. Tente falar mais perto do microfone."
      );
    }
    return text;
  } catch (err) {
    if (err instanceof HttpError) throw err;
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED") || message.includes("403")) {
      throw new HttpError(
        403,
        "Chave da API inválida ou sem permissão. Verifique em Settings > Secrets."
      );
    }
    if (message.includes("RESOURCE_EXHAUSTED") || message.includes("429")) {
      throw new HttpError(
        429,
        "Limite temporário de transcrição atingido. Aguarde alguns segundos e tente novamente."
      );
    }
    throw new HttpError(
      502,
      "Erro ao transcrever o áudio no servidor. Tente novamente ou digite sua ideia."
    );
  }
}
