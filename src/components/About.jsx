import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { expertise } from '../data/portfolio';

export default function About() {
  return <section id="about" className="content-section section-shell">
    <Reveal><SectionHeading eyebrow="About" title={<>Engineering with<br/>purpose and clarity.</>} description="I care about the whole product: how it works, how it feels, and whether it genuinely helps the person using it." /></Reveal>
    <div className="about-layout">
      <Reveal className="about-statement">
        <span className="statement-mark">“</span>
        <p>I&apos;m a developer who learns by making things real. My work sits between <strong>product thinking</strong>, <strong>clean engineering</strong>, and a constant curiosity for how systems fit together.</p>
        <div className="about-signature"><span>Kowshik</span><small>Software Engineer</small></div>
      </Reveal>
      <div className="expertise-grid">
        {expertise.map((item, index) => <Reveal as="article" className="expertise-card" delay={index * 70} key={item.number}>
          <div className="expertise-top"><span><Icon name={item.icon}/></span><small>{item.number}</small></div>
          <h3>{item.title}</h3><p>{item.text}</p>
        </Reveal>)}
      </div>
    </div>
    <Reveal className="metrics-row">
      <div><strong>08+</strong><span>Core technologies</span></div><div><strong>02</strong><span>Featured products</span></div><div><strong>100%</strong><span>Learning by building</span></div><div><strong>∞</strong><span>Room to grow</span></div>
    </Reveal>
  </section>;
}
