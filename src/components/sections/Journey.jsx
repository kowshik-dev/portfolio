import { useState } from 'react';
import Reveal from '../ui/Reveal';
import { journey } from '../../data/portfolio';

export default function Journey() {
  const [active, setActive] = useState(journey.length - 1);
  return <section id="journey" className="section-wrap">
    <Reveal className="showcase-heading"><div><span className="section-kicker">Journey</span><h2 className="section-title">Progress is built in chapters.</h2></div><p>Every chapter added a new way of thinking—from learning syntax to designing complete, useful systems.</p></Reveal>
    <Reveal className="journey-panel" data-spotlight>
      <div className="journey-panel-head"><div><span className="journey-label">Developer path</span><p>03 chapters / always in progress</p></div><span className="journey-current"><i />Current: shipping products</span></div>
      <div className="journey-track" aria-hidden="true"><span />{journey.map((item, index) => <i key={item.phase} className={index === active ? 'is-current' : ''} />)}</div>
      <div className="journey-grid">
        {journey.map((item, index) => <article key={item.phase} tabIndex="0" className={`journey-card ${active === index ? 'is-current' : ''}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
          <div className="journey-card-head"><span className="journey-index">0{index + 1}</span><span className="journey-phase">{item.phase}</span></div>
          <h3>{item.title}</h3><p>{item.description}</p>
          <div className="journey-skills">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          <footer><span>{item.footnote}</span><b>{item.current ? '↗' : '→'}</b></footer>
        </article>)}
      </div>
    </Reveal>
  </section>;
}
