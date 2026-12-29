import 'dotenv/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import type { IncomingMessage, ServerResponse } from 'http';
import { defineConfig, type Plugin } from 'vite';
import { HttpError, transcribeAudioPayload } from './server/transcribe';

function transcribeApiPlugin(): Plugin {
  const handleTranscribe = async (req: IncomingMessage, res: ServerResponse) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.end(JSON.stringify({ error: 'Método não permitido.' }));
      return;
    }

    try {
      const chunks: Buffer[] = [];
      let totalBytes = 0;
      const maxBytes = 20 * 1024 * 1024;

      for await (const chunk of req) {
        const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        totalBytes += buf.length;
        if (totalBytes > maxBytes) {
          res.statusCode = 413;
          res.end(JSON.stringify({ error: 'Áudio grande demais.' }));
          return;
        }
        chunks.push(buf);
      }

      const raw = Buffer.concat(chunks).toString('utf-8');
      const parsed = raw ? JSON.parse(raw) : {};
      const text = await transcribeAudioPayload(parsed);
      res.statusCode = 200;
      res.end(JSON.stringify({ text }));
    } catch (err) {
      if (err instanceof HttpError) {
        res.statusCode = err.status;
        res.end(JSON.stringify({ error: err.message }));
        return;
      }
      res.statusCode = 500;
      res.end(JSON.stringify({ error: 'Erro ao processar áudio no servidor.' }));
    }
  };

  return {
    name: 'vectura-transcribe-api',
    configureServer(server) {
      server.middlewares.use('/api/transcribe', handleTranscribe);
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/transcribe', handleTranscribe);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), transcribeApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
