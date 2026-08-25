import { createHash } from 'node:crypto';
import { Router } from 'express';
import mongoose from 'mongoose';
import AiInteraction from '../models/AiInteraction.js';
import { analyzeProjectBrief, answerPortfolioQuestion } from '../services/ai.js';

const router = Router();

function clean(value, limit) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : '';
}

function safetyId(request) {
  const value = request.ip || request.socket.remoteAddress || 'anonymous';
  return createHash('sha256').update(value).digest('hex');
}

async function logInteraction(data) {
  if (mongoose.connection.readyState !== 1) return;
  try { await AiInteraction.create(data); }
  catch (error) { console.warn(`[ai] interaction log skipped: ${error.message}`); }
}

router.post('/chat', async (request, response, next) => {
  try {
    const message = clean(request.body.message, 800);
    const sessionId = clean(request.body.sessionId, 80) || 'anonymous';
    const history = Array.isArray(request.body.history)
      ? request.body.history.slice(-6).map((item) => ({ role: item.role === 'assistant' ? 'assistant' : 'user', content: clean(item.content, 800) })).filter((item) => item.content)
      : [];
    if (message.length < 2) return response.status(422).json({ ok: false, message: 'Ask a question with at least 2 characters.' });

    const result = await answerPortfolioQuestion({ message, history, safetyId: safetyId(request) });
    void logInteraction({ sessionId, kind: 'chat', input: message, output: result.output, mode: result.mode, model: result.model });
    return response.json({ ok: true, answer: result.output, mode: result.mode, model: result.model });
  } catch (error) {
    return next(error);
  }
});

router.post('/analyze', async (request, response, next) => {
  try {
    const brief = {
      projectType: clean(request.body.projectType, 80),
      budget: clean(request.body.budget, 60),
      message: clean(request.body.message, 3000),
    };
    const sessionId = clean(request.body.sessionId, 80) || 'anonymous';
    if (brief.message.length < 20) return response.status(422).json({ ok: false, message: 'Add at least 20 characters to the project brief before analysis.' });

    const result = await analyzeProjectBrief({ brief, safetyId: safetyId(request) });
    void logInteraction({ sessionId, kind: 'brief', input: brief.message, output: result.output, mode: result.mode, model: result.model });
    return response.json({ ok: true, analysis: result.output, mode: result.mode, model: result.model });
  } catch (error) {
    return next(error);
  }
});

export default router;
