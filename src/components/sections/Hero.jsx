import { useEffect, useState } from 'react';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { heroRoles, person, skills } from '../../data/portfolio';

export default function Hero({ system }) {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setRole((value) => (value + 1) % heroRoles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  return <section id="home" className="hero">
    <div className="hero-watermark" aria-hidden="true">K/DEV</div>
    <div className="hero-side-rail" aria-hidden="true"><span>01</span><i/><b>Portfolio / 2026</b></div>
    <div className="hero-grid">
      <Reveal className="hero-copy">
        <div className="hero-filebar"><span><Icon name="code" size={14}/>hero.engineer.jsx</span><b><i/>main / live</b></div>
        <p className="eyebrow">Software engineer / product builder</p>
        <h1 className="hero-title">
          <span className="hero-title-line" data-line="01">Engineering</span>
          <span className="hero-title-line highlight" data-line="02">bold products</span>
          <span className="hero-title-line hero-title-shift" data-line="03">from clean logic.</span>
        </h1>
        <p className="hero-subtext">I turn complex problems into clear full-stack products—combining deliberate interfaces, secure APIs, and data systems built to scale.</p>
        <div className="hero-role" aria-live="polite"><span>Currently shipping</span><strong key={heroRoles[role]}>{heroRoles[role]}</strong></div>
        <div className="hero-actions">
          <a className="primary-btn magnetic" href="#work">Explore my work <Icon name="arrowRight" size={16}/></a>
          <a className="secondary-btn" href="#contact">Start a conversation</a>
        </div>
        <div className="hero-proof" aria-label="Developer highlights">
          <div><strong>02</strong><span>Shipped systems</span></div>
          <div><strong>04</strong><span>Product layers</span></div>
          <div><strong>∞</strong><span>Build curiosity</span></div>
        </div>
        <div className={`hero-api-status ${system.live ? 'is-live' : ''}`}><i/><span>{system.live ? `MERN API live · ${system.latency}ms · ${system.health.ai} AI` : 'Frontend ready · API awaiting connection'}</span></div>
      </Reveal>
      <Reveal className="profile-column" delay={120}>
        <div className="profile-stage">
          <span className="profile-orbit orbit-one" aria-hidden="true"/><span className="profile-orbit orbit-two" aria-hidden="true"/>
          <div className="stack-node node-react"><i>R</i><span>Interface</span><b>React</b></div>
          <div className="stack-node node-node"><i>N</i><span>Runtime</span><b>Node.js</b></div>
          <div className="stack-node node-mongo"><i>M</i><span>Database</span><b>MongoDB</b></div>
          <div className="profile-card" data-spotlight>
            <div className="profile-meta"><span>Portrait / 2026</span><span>BD — 24°N</span></div>
            <img src={person.image} alt="Kowshik wearing a formal suit" />
            <div className="mini-card"><div><strong>{person.name}</strong><span>{person.role}</span></div><span className="status-dot" title={person.availability} /></div>
            <div className="profile-code"><span>01</span><b>FULL STACK</b></div>
          </div>
          <div className="hero-terminal" data-spotlight>
            <header><span className="window-dots"><i/><i/><i/></span><b>build.output</b></header>
            <p><span>$</span> npm run create</p>
            <small><i/>compiled with purpose · 0 errors</small>
          </div>
          <div className="profile-coordinate"><span>24.7136° N</span><span>90.4319° E</span></div>
        </div>
      </Reveal>
    </div>
    <div className="hero-marquee" aria-hidden="true"><div>{[...skills, ...skills].map((skill, index) => <span key={`${skill}-${index}`}>{skill}<i /></span>)}</div></div>
  </section>;
}
