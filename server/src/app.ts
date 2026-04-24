import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';
import { v1Router } from './routes/v1/index.js';

export function createApp() {
  const app = express();
  app.use(helmet({ contentSecurityPolicy: false }));
  const devOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];
  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN ?? devOrigins,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '256kb' }));

  app.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/v1', v1Router);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
