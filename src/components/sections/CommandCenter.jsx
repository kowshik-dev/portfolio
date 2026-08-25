import { useEffect, useMemo, useState } from 'react';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';

const layers = [
  { key: 'interface', label: 'Interface', code: '01', accent: 'React' },
  { key: 'server', label: 'Server', code: '02', accent: 'Express' },
  { key: 'data', label: 'Data', code: '03', accent: 'MongoDB' },
  { key: 'workflow', label: 'Delivery', code: '04', accent: 'CI / CD' },
];

function formatUptime(seconds = 0) {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  return `${Math.floor(seconds / 3600)}h`;
}

export default function CommandCenter({ system }) {
  const [clock, setClock] = useState(() => new Date());
  const stack = system.portfolio.stack;
  const status = system.live ? 'Operational' : 'Local fallback';
  const database = system.health.database === 'connected' ? 'Connected' : 'Awaiting MongoDB';
  const commands = useMemo(() => [
    'npm run build',
    'node server/index.js',
    'GET /api/health',
    'POST /api/contact',
  ], []);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <section id="stack" className="section-wrap command-section">
    <Reveal className="showcase-heading">
      <div><span className="section-kicker">Engineering stack</span><h2 className="section-title">A live view under the hood.</h2></div>
      <p>This portfolio is not a static mockup. It is a React interface connected to an Express API and a MongoDB-backed inquiry workflow.</p>
    </Reveal>

    <Reveal className="command-center" data-spotlight>
      <header className="command-toolbar">
        <span className="window-dots"><i /><i /><i /></span>
        <span>kowshik.dev / architecture.console</span>
        <span className={`system-chip ${system.live ? 'is-live' : ''}`}><i />{status}</span>
      </header>

      <div className="command-layout">
        <div className="terminal-panel">
          <div className="terminal-heading"><span>Runtime telemetry</span><b>{clock.toLocaleTimeString('en-GB')}</b></div>
          <div className="terminal-lines" aria-label="Application runtime details">
            <p><span>kowshik@portfolio</span>:<b>~</b>$ curl /api/health</p>
            <p className="terminal-response">{'{'} <i>service</i>: &quot;portfolio-api&quot;, <i>status</i>: &quot;{status.toLowerCase()}&quot; {'}'}</p>
            <p><span>api</span> latency <b>{system.latency ? `${system.latency}ms` : 'standby'}</b></p>
            <p><span>database</span> state <b>{database}</b></p>
            <p><span>ai engine</span> mode <b>{system.health.ai === 'openai' ? 'OpenAI Responses' : 'Local knowledge'}</b></p>
            <p><span>runtime</span> uptime <b>{formatUptime(system.health.uptime)}</b></p>
          </div>
          <div className="command-loop">{commands.map((command) => <span key={command}><Icon name="terminal" size={14} />{command}</span>)}</div>
        </div>

        <div className="architecture-panel">
          <div className="architecture-flow" aria-label="MERN application architecture">
            <div><small>Client</small><strong>React</strong><span>Interactive UI</span></div>
            <i><Icon name="arrowRight" size={18} /></i>
            <div><small>API</small><strong>Express</strong><span>Secure REST</span></div>
            <i><Icon name="arrowRight" size={18} /></i>
            <div><small>Data</small><strong>MongoDB</strong><span>Persistent inbox</span></div>
          </div>
          <div className="stack-matrix">{layers.map((layer) => <article key={layer.key}>
            <span>{layer.code}</span><div><small>{layer.label}</small><strong>{layer.accent}</strong></div>
            <ul>{(stack[layer.key] || []).map((item) => <li key={item}>{item}</li>)}</ul>
          </article>)}</div>
        </div>
      </div>
    </Reveal>
  </section>;
}
