import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  handleAdminAction,
  handleAdminGetStatus,
  handleDeleteCustomPack,
  handleDeleteSubmission,
  handleListActiveSessions,
  handleListCustomPacks,
  handleListSubmissions,
  handleSaveCustomPack,
  handleSessionAction,
  handleSubmitAttempt,
  handleTokenGet,
  handleTokenPost,
  processGradeEssays,
} from './api/_backend.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));
  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    next();
  });

  app.post('/api/grade-essays', async (req, res) => {
    const result = await processGradeEssays(
      (req.body ?? {}) as {
        examSubject?: string;
        examGrade?: string;
        essays?: { questionNumber: number; answer: string }[];
      }
    );
    return res.status(result.status).json(result.body);
  });

  app.get('/api/admin', async (req, res) => {
    const result = await handleAdminGetStatus(req.headers.authorization);
    return res.status(result.status).json(result.body);
  });

  app.post('/api/admin', async (req, res) => {
    const result = await handleAdminAction(
      (req.body ?? {}) as { action?: string; password?: string }
    );
    return res.status(result.status).json(result.body);
  });

  app.post('/api/submissions', async (req, res) => {
    const result = await handleSubmitAttempt(req.body);
    return res.status(result.status).json(result.body);
  });

  app.get('/api/submissions', async (req, res) => {
    const result = await handleListSubmissions(req.headers.authorization);
    return res.status(result.status).json(result.body);
  });

  app.delete('/api/submissions', async (req, res) => {
    const attemptId = typeof req.query.attemptId === 'string' ? req.query.attemptId : '';
    const result = await handleDeleteSubmission(req.headers.authorization, attemptId);
    return res.status(result.status).json(result.body);
  });

  app.get('/api/sessions', async (req, res) => {
    const result = await handleListActiveSessions(req.headers.authorization);
    return res.status(result.status).json(result.body);
  });

  app.post('/api/sessions', async (req, res) => {
    const result = await handleSessionAction(req.headers.authorization, req.body);
    return res.status(result.status).json(result.body);
  });

  app.get('/api/packs', async (_req, res) => {
    const result = await handleListCustomPacks();
    return res.status(result.status).json(result.body);
  });

  app.post('/api/packs', async (req, res) => {
    const result = await handleSaveCustomPack(req.headers.authorization, req.body);
    return res.status(result.status).json(result.body);
  });

  app.delete('/api/packs', async (req, res) => {
    const packKey = typeof req.query.packKey === 'string' ? req.query.packKey : '';
    const result = await handleDeleteCustomPack(req.headers.authorization, packKey);
    return res.status(result.status).json(result.body);
  });

  app.get('/api/tokens', async (req, res) => {
    const mode = typeof req.query.mode === 'string' ? req.query.mode : '';
    const result = await handleTokenGet(req.headers.authorization, mode);
    return res.status(result.status).json(result.body);
  });

  app.post('/api/tokens', async (req, res) => {
    const result = await handleTokenPost(req.headers.authorization, req.body);
    return res.status(result.status).json(result.body);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CATASN server listening on http://localhost:${PORT}`);
  });
}

startServer();
