const configuredUrl = import.meta.env.VITE_API_URL?.trim();
const apiBaseUrl = (configuredUrl || '/api').replace(/\/$/, '');

function getSessionId() {
  const key = 'kowshik-ai-session';
  const existing = window.localStorage.getItem(key);
  if (existing) return existing;
  const sessionId = window.crypto?.randomUUID?.() || `session-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  window.localStorage.setItem(key, sessionId);
  return sessionId;
}

async function request(path, options = {}) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || 'The request could not be completed.');
    error.status = response.status;
    error.fieldErrors = payload.fieldErrors || {};
    throw error;
  }
  return payload;
}

export function getSystemHealth(signal) {
  return request('/health', { signal });
}

export function getPortfolio(signal) {
  return request('/portfolio', { signal });
}

export function submitInquiry(data) {
  return request('/contact', { method: 'POST', body: JSON.stringify(data) });
}

export function askPortfolioAi(message, history = []) {
  return request('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message, history, sessionId: getSessionId() }),
  });
}

export function analyzeProjectBrief(brief) {
  return request('/ai/analyze', {
    method: 'POST',
    body: JSON.stringify({ ...brief, sessionId: getSessionId() }),
  });
}
