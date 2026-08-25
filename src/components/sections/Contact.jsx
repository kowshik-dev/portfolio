import { useState } from 'react';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { analyzeProjectBrief, submitInquiry } from '../../lib/api';
import { person } from '../../data/portfolio';

const initialForm = { name: '', email: '', projectType: '', budget: '', message: '', company: '', source: 'portfolio' };

export default function Contact({ apiLive, databaseOnline }) {
  const [form, setForm] = useState(initialForm);
  const [state, setState] = useState({ status: 'idle', message: '', fieldErrors: {} });
  const [analysis, setAnalysis] = useState({ status: 'idle', data: null, message: '', mode: 'local' });

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (state.fieldErrors[name]) setState((current) => ({ ...current, fieldErrors: { ...current.fieldErrors, [name]: '' } }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setState({ status: 'loading', message: '', fieldErrors: {} });
    try {
      const result = await submitInquiry(form);
      setState({ status: 'success', message: result.message, fieldErrors: {} });
      setForm(initialForm);
    } catch (error) {
      setState({ status: 'error', message: error.message, fieldErrors: error.fieldErrors || {} });
    }
  };

  const onAnalyze = async () => {
    if (form.message.trim().length < 20) {
      setAnalysis({ status: 'error', data: null, message: 'Add at least 20 characters to your project brief first.', mode: 'local' });
      return;
    }
    setAnalysis({ status: 'loading', data: null, message: '', mode: 'local' });
    try {
      const result = await analyzeProjectBrief({ projectType: form.projectType, budget: form.budget, message: form.message });
      setAnalysis({ status: 'success', data: result.analysis, message: '', mode: result.mode });
    } catch (error) {
      setAnalysis({ status: 'error', data: null, message: error.message, mode: 'local' });
    }
  };

  return <section id="contact" className="section-wrap contact-section">
    <Reveal className="contact-shell" data-spotlight>
      <div className="contact-copy">
        <span className="section-kicker">Start a project</span>
        <h2>Have an ambitious idea?<br/><em>Let&apos;s engineer it.</em></h2>
        <p>Share the problem, the product, or the rough sketch. I&apos;ll respond with thoughtful next steps—not a generic sales reply.</p>
        <div className="contact-direct">
          <small>Prefer email?</small>
          <a href={`mailto:${person.email}`}>{person.email}<Icon name="arrowUpRight" size={17} /></a>
        </div>
        <div className={`contact-api ${databaseOnline ? 'is-live' : ''}`}><i /><span>{databaseOnline ? 'Secure API online · MongoDB persistence ready' : apiLive ? 'API online · add MongoDB URI to enable the inbox' : 'API offline · direct email remains available'}</span></div>
      </div>

      <form className="contact-form" onSubmit={onSubmit} noValidate>
        <div className="form-row">
          <label><span>Your name</span><input name="name" value={form.name} onChange={onChange} autoComplete="name" placeholder="How should I address you?" required />{state.fieldErrors.name && <small>{state.fieldErrors.name}</small>}</label>
          <label><span>Work email</span><input type="email" name="email" value={form.email} onChange={onChange} autoComplete="email" placeholder="you@company.com" required />{state.fieldErrors.email && <small>{state.fieldErrors.email}</small>}</label>
        </div>
        <div className="form-row">
          <label><span>Project type</span><select name="projectType" value={form.projectType} onChange={onChange} required><option value="">Select a direction</option><option>Full-stack product</option><option>Frontend experience</option><option>Backend / API system</option><option>Developer tool</option><option>Something experimental</option></select>{state.fieldErrors.projectType && <small>{state.fieldErrors.projectType}</small>}</label>
          <label><span>Indicative budget</span><select name="budget" value={form.budget} onChange={onChange}><option value="">Let&apos;s discuss</option><option>Under $1k</option><option>$1k – $3k</option><option>$3k – $7k</option><option>$7k+</option></select></label>
        </div>
        <label><span>Project brief</span><textarea name="message" value={form.message} onChange={onChange} rows="6" placeholder="What are you building, who is it for, and what would success look like?" required />{state.fieldErrors.message && <small>{state.fieldErrors.message}</small>}</label>
        <label className="form-trap" aria-hidden="true">Company<input name="company" value={form.company} onChange={onChange} tabIndex="-1" autoComplete="off" /></label>
        {analysis.status === 'success' && <div className="brief-analysis">
          <header><div><span><Icon name="sparkles" size={16}/></span><div><small>{analysis.mode === 'openai' ? 'AI project analysis' : 'Smart project analysis'}</small><strong>{analysis.data.headline}</strong></div></div><b>{analysis.data.fit}</b></header>
          <p>{analysis.data.summary}</p>
          <div className="brief-analysis-grid">
            <div><small>Recommended stack</small><ul>{analysis.data.recommendedStack.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><small>Core features</small><ul>{analysis.data.features.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><small>Delivery phases</small><ol>{analysis.data.phases.map((item) => <li key={item}>{item}</li>)}</ol></div>
          </div>
          <footer><Icon name="arrowRight" size={15}/><span>{analysis.data.nextStep}</span></footer>
        </div>}
        {analysis.status === 'error' && <span className="brief-analysis-error" role="status">{analysis.message}</span>}
        <div className="form-action">
          <button className="primary-btn" type="submit" disabled={state.status === 'loading'}>{state.status === 'loading' ? 'Sending brief…' : 'Send project brief'}<Icon name="arrowRight" size={17} /></button>
          <button className="ai-analyze-button" type="button" onClick={onAnalyze} disabled={analysis.status === 'loading'}><Icon name="sparkles" size={16}/>{analysis.status === 'loading' ? 'Analyzing…' : analysis.status === 'success' ? 'Analyze again' : 'Analyze with AI'}</button>
          <span className={`form-message ${state.status}`} role="status">{state.message}</span>
        </div>
      </form>
    </Reveal>
  </section>;
}
