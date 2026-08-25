import { Router } from 'express';
import { portfolioPayload } from '../data/portfolio.js';

const router = Router();

router.get('/', (_request, response) => {
  response.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
  response.json({ ok: true, data: portfolioPayload });
});

export default router;
