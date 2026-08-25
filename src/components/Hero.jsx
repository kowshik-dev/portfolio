import { useEffect, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { heroRoles, person, skills } from '../data/portfolio';

export default function Hero() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setRole((value) => (value + 1) % heroRoles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  return <section id="home" className="hero section-shell">
    <div className="hero-grid">
      <Reveal className="hero-copy">
        <div className="availability"><i />{person.availability}</div>
        <p className="hero-overline">Software engineer / product builder</p>
        <h1>Building digital<br/><em>products</em> that<br/>feel considered.</h1>
        <div className="hero-role" aria-live="polite"><span>Currently focused on</span><strong key={heroRoles[role]}>{heroRoles[role]}</strong></div>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore my work <Icon name="arrowRight"/></a>
          <a className="button button-ghost" href={`mailto:${person.email}`}>Start a conversation</a>
        </div>
      </Reveal>
      <Reveal className="portrait-wrap" delay={120}>
        <div className="portrait-frame">
          <div className="portrait-top"><span>Portrait / 2026</span><span>BD — 24°N</span></div>
          <img src={person.image} alt="Kowshik wearing a formal suit" />
          <div className="portrait-card"><div><small>Software Engineer</small><strong>{person.name}</strong></div><span className="portrait-status"><i />Open to work</span></div>
        </div>
        <span className="portrait-code">K/01</span>
      </Reveal>
    </div>
    <Reveal className="skill-marquee" delay={220}><div>{[...skills, ...skills].map((skill, index) => <span key={`${skill}-${index}`}>{skill}<i /></span>)}</div></Reveal>
    <a className="scroll-cue" href="#about"><span>Scroll to discover</span><i /></a>
  </section>;
}
