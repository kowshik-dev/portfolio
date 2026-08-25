import { createHash } from 'node:crypto';
import { Router } from 'express';
import mongoose from 'mongoose';
import Inquiry from '../models/Inquiry.js';

const router = Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

router.post('/', async (request, response, next) => {
  try {
    const company = clean(request.body.company);
    if (company) return response.status(200).json({ ok: true, message: 'Message received.' });

    const payload = {
      name: clean(request.body.name),
      email: clean(request.body.email).toLowerCase(),
      projectType: clean(request.body.projectType),
      budget: clean(request.body.budget) || 'Not specified',
      message: clean(request.body.message),
    };

    const fieldErrors = {};
    if (payload.name.length < 2 || payload.name.length > 80) fieldErrors.name = 'Enter a name between 2 and 80 characters.';
    if (!emailPattern.test(payload.email) || payload.email.length > 160) fieldErrors.email = 'Enter a valid email address.';
    if (!payload.projectType || payload.projectType.length > 80) fieldErrors.projectType = 'Choose a project type.';
    if (payload.message.length < 20 || payload.message.length > 3000) fieldErrors.message = 'Tell me about the project in 20–3000 characters.';
    if (Object.keys(fieldErrors).length) return response.status(422).json({ ok: false, message: 'Please check the form.', fieldErrors });

    if (mongoose.connection.readyState !== 1) {
      return response.status(503).json({ ok: false, code: 'DATABASE_OFFLINE', message: 'The inquiry service is warming up. Please email contact@kowshik.dev.' });
    }

    const rawIp = request.ip || request.socket.remoteAddress || 'unknown';
    const inquiry = await Inquiry.create({
      ...payload,
      source: clean(request.body.source) || 'portfolio',
      metadata: {
        userAgent: clean(request.get('user-agent')).slice(0, 500),
        ipHash: createHash('sha256').update(rawIp).digest('hex'),
      },
    });

    return response.status(201).json({
      ok: true,
      message: 'Thanks — your project brief is in my inbox.',
      inquiryId: inquiry.id,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
