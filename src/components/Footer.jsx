import { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { person, socials } from '../data/portfolio';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(person.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${person.email}`; }
  };
  return <footer id="contact" className="site-footer">
    <Reveal className="footer-inner">
      <div className="footer-kicker"><span>Have a project in mind?</span><span className="footer-available"><i />{person.availability}</span></div>
      <a className="footer-cta" href={`mailto:${person.email}`}><span>Let&apos;s talk</span><i><Icon name="arrowRight" size={34}/></i></a>
      <div className="footer-note"><p>I build clear, useful digital products and web experiences. If that sounds like what you need, send me a note.</p><button type="button" onClick={copyEmail}>{person.email}<Icon name={copied ? 'check' : 'copy'} size={16}/><span aria-live="polite">{copied ? 'Copied' : ''}</span></button></div>
      <div className="footer-bottom"><p>© {new Date().getFullYear()} Kowshik. Built with React.</p><nav aria-label="Social links">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>)}</nav><a href="#home">Back to top <span>↑</span></a></div>
    </Reveal>
  </footer>;
}
