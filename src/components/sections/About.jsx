import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { expertise } from '../../data/portfolio';

export default function About() {
  return <section id="about" className="section-wrap">
    <Reveal className="showcase-heading"><div><span className="section-kicker">About</span><h2 className="section-title">Engineering with purpose and clarity.</h2></div><p>I care about the whole product: how it works, how it feels, and whether it genuinely helps the person using it.</p></Reveal>
    <div className="about-grid">
      <Reveal className="copy-panel" data-spotlight>
        <span className="statement-mark">“</span>
        <p>I&apos;m a developer who learns by making things real. My work sits between <strong>product thinking</strong>, <strong>clean engineering</strong>, and a constant curiosity for how systems fit together.</p>
        <p>From client-side interaction to API architecture and persistent data, I enjoy owning the full journey from idea to shipped product.</p>
        <div className="about-signature"><span>Kowshik</span><small>Software Engineer · Bangladesh</small></div>
      </Reveal>
      <Reveal as="aside" className="feature-panel" aria-label="Core strengths"><div className="stack-list">{expertise.map((item) => <div className="stack-item" key={item.number}><div className="icon"><Icon name={item.icon} size={19}/></div><div><strong>{item.title}</strong><span>{item.text}</span></div></div>)}</div></Reveal>
    </div>
    <Reveal className="metrics">
      <div className="metric"><strong>08+</strong><span>Core technologies</span></div><div className="metric"><strong>02</strong><span>Featured products</span></div><div className="metric"><strong>MERN</strong><span>Full-stack architecture</span></div><div className="metric"><strong>∞</strong><span>Room to grow</span></div>
    </Reveal>
  </section>;
}
