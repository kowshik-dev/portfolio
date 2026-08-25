import { useEffect, useState } from 'react';
import { getPortfolio, getSystemHealth } from '../lib/api';

const fallbackStack = {
  interface: ['React', 'Vite', 'JavaScript', 'CSS systems'],
  server: ['Node.js', 'Express', 'REST APIs', 'OpenAI Responses'],
  data: ['MongoDB', 'Mongoose', 'Schema design'],
  workflow: ['Git', 'Linux', 'Netlify', 'Serverless Functions'],
};

export default function usePortfolioApi() {
  const [state, setState] = useState({
    live: false,
    latency: null,
    health: { database: 'offline', ai: 'local', runtime: 'Node.js', uptime: 0 },
    portfolio: { stack: fallbackStack },
  });

  useEffect(() => {
    const controller = new AbortController();
    const started = performance.now();
    Promise.all([getSystemHealth(controller.signal), getPortfolio(controller.signal)])
      .then(([health, portfolio]) => setState({
        live: true,
        latency: Math.max(1, Math.round(performance.now() - started)),
        health,
        portfolio: portfolio.data,
      }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState((current) => ({ ...current, live: false }));
      });
    return () => controller.abort();
  }, []);

  return state;
}
