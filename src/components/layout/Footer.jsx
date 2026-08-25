import { useState } from 'react';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { person, socials } from '../../data/portfolio';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(person.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${person.email}`; }
  };
  return <footer className="site-footer">
    <Reveal className="footer-inner">
      <div className="footer-topline"><span>Have a project in mind?</span><span className="footer-status"><span />{person.availability}</span></div>
      <a className="footer-cta" href="#contact"><span>Let&apos;s talk</span><Icon name="arrowRight" size={34}/></a>
      <div className="footer-note-row">
        <p>I build clear, useful digital products and web experiences. If that sounds like what you need, send me a note.</p>
        <div className={`footer-email-card ${copied ? 'is-copied' : ''}`}>
          <a className="footer-email-identity" href={`mailto:${person.email}`}>
            <span className="footer-email-icon"><Icon name="mail" size={18}/></span>
            <span><small>Drop me a line</small><strong>{person.email}</strong></span>
          </a>
          <button className="footer-copy" type="button" onClick={copyEmail} aria-label={`Copy ${person.email}`}>
            <Icon name={copied ? 'check' : 'copy'} size={15}/><span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <span className="sr-only" aria-live="polite">{copied ? 'Email copied to clipboard' : ''}</span>
        </div>
      </div>
      <div className="footer-lower"><p>© {new Date().getFullYear()} Kowshik. Built with the MERN stack.</p><nav className="footer-socials" aria-label="Social links">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>)}</nav><a className="back-to-top" href="#home">Back to top ↑</a></div>
    </Reveal>
  </footer>;
}
