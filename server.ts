import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { HttpError, transcribeAudioPayload } from "./server/transcribe.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "20mb" }));

app.post("/api/transcribe", async (req, res) => {
  try {
    const text = await transcribeAudioPayload(req.body ?? {});
    res.json({ text });
  } catch (err) {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: "Erro interno ao transcrever áudio." });
  }
});

const distPath = path.resolve(__dirname, "dist");
app.use(express.static(distPath));

app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`Vectura server running on port ${port}`);
});
