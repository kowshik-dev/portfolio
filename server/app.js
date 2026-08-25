import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import aiRouter from './routes/ai.js';
import contactRouter from './routes/contact.js';
import healthRouter from './routes/health.js';
import portfolioRouter from './routes/portfolio.js';

const app = express();
const defaultOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://kowshik.dev',
  'https://www.kowshik.dev',
];
const configuredOrigins = (process.env.CLIENT_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = new Set([...defaultOrigins, ...configuredOrigins]);

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin(origin, callback) {
    const isNetlifyPreview = origin && /^https:\/\/[a-z0-9-]+(?:--[a-z0-9-]+)?\.netlify\.app$/i.test(origin);
    if (!origin || allowedOrigins.has(origin) || isNetlifyPreview) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS.'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json({ limit: '32kb' }));

app.use('/api', rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: 'draft-8', legacyHeaders: false }));
app.use('/api/contact', rateLimit({ windowMs: 15 * 60_000, limit: 8, standardHeaders: 'draft-8', legacyHeaders: false }));
app.use('/api/ai', rateLimit({ windowMs: 15 * 60_000, limit: 24, standardHeaders: 'draft-8', legacyHeaders: false }));
app.use('/api/health', healthRouter);
app.use('/api/portfolio', portfolioRouter);
app.use('/api/contact', contactRouter);
app.use('/api/ai', aiRouter);

app.use('/api/{*path}', (_request, response) => response.status(404).json({ ok: false, message: 'API route not found.' }));
app.use((error, _request, response, _next) => {
  console.error(error);
  const status = error.message === 'Origin is not allowed by CORS.' ? 403 : Number(error.status || error.statusCode) || 500;
  const message = status === 403 ? error.message : status === 400 ? 'The request body is not valid JSON.' : 'Unexpected server error.';
  response.status(status).json({ ok: false, message });
});

export default app;
