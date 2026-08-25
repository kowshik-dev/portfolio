import { useEffect, useRef, useState } from 'react';
import Icon from '../ui/Icon';
import { askPortfolioAi } from '../../lib/api';

const greeting = {
  role: 'assistant',
  content: 'Hi — I’m Kowshik’s portfolio assistant. Ask about his MERN skills, projects, engineering approach, or fit for your idea.',
};
const suggestions = ['What does Kowshik build?', 'Tell me about his MERN stack', 'Is he available for a project?'];

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([greeting]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('local');
  const endRef = useRef(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const send = async (value) => {
    const message = value.trim();
    if (!message || loading) return;
    const history = messages.slice(-6);
    setMessages((current) => [...current, { role: 'user', content: message }]);
    setInput('');
    setLoading(true);
    try {
      const result = await askPortfolioAi(message, history);
      setMode(result.mode);
      setMessages((current) => [...current, { role: 'assistant', content: result.answer }]);
    } catch (error) {
      setMessages((current) => [...current, { role: 'assistant', content: `${error.message} You can still reach Kowshik at contact@kowshik.dev.`, error: true }]);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    void send(input);
  };

  return <div className={`ai-concierge ${open ? 'is-open' : ''}`}>
    <button className="ai-launcher" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? 'Close AI portfolio assistant' : 'Open AI portfolio assistant'} aria-expanded={open}>
      <span className="ai-launcher-orbit" aria-hidden="true" />
      <span className="ai-launcher-icon"><Icon name={open ? 'close' : 'sparkles'} size={20}/></span>
      <span className="ai-launcher-copy"><small>Portfolio AI</small><strong>{open ? 'Close assistant' : 'Ask Kowshik AI'}</strong></span>
    </button>

    <aside className="ai-panel" aria-hidden={!open} aria-label="Kowshik portfolio AI assistant">
      <header className="ai-panel-head">
        <div><span className="ai-avatar"><Icon name="brain" size={20}/></span><div><strong>Kowshik AI</strong><small><i />Portfolio concierge</small></div></div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant"><Icon name="close" size={18}/></button>
      </header>

      <div className="ai-context-bar"><Icon name="shield" size={14}/><span>Answers are grounded in approved portfolio data</span></div>
      <div className="ai-messages" aria-live="polite">
        {messages.map((message, index) => <div className={`ai-message ${message.role} ${message.error ? 'is-error' : ''}`} key={`${message.role}-${index}`}>
          {message.role === 'assistant' && <span className="ai-message-mark">K</span>}
          <p>{message.content}</p>
        </div>)}
        {loading && <div className="ai-message assistant"><span className="ai-message-mark">K</span><span className="ai-thinking"><i/><i/><i/></span></div>}
        <div ref={endRef} />
      </div>

      {messages.length === 1 && <div className="ai-suggestions">{suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => void send(suggestion)}>{suggestion}<Icon name="arrowUpRight" size={13}/></button>)}</div>}

      <form className="ai-composer" onSubmit={onSubmit}>
        <input value={input} onChange={(event) => setInput(event.target.value)} maxLength="800" placeholder="Ask about skills, projects, or fit…" aria-label="Message for portfolio assistant" />
        <button type="submit" disabled={loading || !input.trim()} aria-label="Send message"><Icon name="send" size={17}/></button>
      </form>
      <footer><span><i />{mode === 'openai' ? 'OpenAI powered' : 'Local intelligence'}</span><small>AI can make mistakes</small></footer>
    </aside>
  </div>;
}
