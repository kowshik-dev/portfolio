import { Router } from 'express';
import { getDatabaseStatus } from '../config/database.js';

const router = Router();
const startedAt = Date.now();

router.get('/', (_request, response) => {
  const database = getDatabaseStatus();
  response.json({
    ok: true,
    service: 'kowshik-portfolio-api',
    version: '3.0.0',
    runtime: 'Node.js',
    database,
    ai: process.env.OPENAI_API_KEY ? 'openai' : 'local',
    uptime: Math.floor((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
  });
});

export default router;
