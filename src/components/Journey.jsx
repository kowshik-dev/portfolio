import { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { journey } from '../data/portfolio';

export default function Journey() {
  const [active, setActive] = useState(journey.length - 1);
  return <section id="journey" className="content-section section-shell">
    <Reveal><SectionHeading eyebrow="Journey" title={<>Progress has never<br/>been a straight line.</>} description="Every chapter added a new way of thinking—from learning syntax to designing complete, useful systems." /></Reveal>
    <Reveal className="journey-console">
      <header><div><span>Developer path</span><strong>03 chapters / ongoing</strong></div><div className="live-chip"><i />Current: shipping projects</div></header>
      <div className="journey-progress" aria-hidden="true"><span style={{ width: `${((active + 1) / journey.length) * 100}%` }} />{journey.map((item, index) => <i key={item.phase} className={index <= active ? 'reached' : ''} />)}</div>
      <div className="journey-cards">
        {journey.map((item, index) => <article key={item.phase} className={`journey-card ${active === index ? 'active' : ''}`} onMouseEnter={() => setActive(index)}>
          <button type="button" onFocus={() => setActive(index)} onClick={() => setActive(index)} aria-label={`Show ${item.phase} chapter`}>
            <div className="journey-card-top"><span>0{index + 1}</span><small>{item.phase}</small>{item.current && <b>Now</b>}</div>
            <h3>{item.title}</h3><p>{item.description}</p>
            <div className="tag-list">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            <footer><span>{item.footnote}</span><Icon name={item.current ? 'arrowUpRight' : 'arrowRight'} size={17}/></footer>
          </button>
        </article>)}
      </div>
    </Reveal>
  </section>;
}
