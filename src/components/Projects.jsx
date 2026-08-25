import { useMemo, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolio';

const filters = ['All', ...new Set(projects.map((project) => project.category))];

function ProjectCard({ project, delay }) {
  return <Reveal as="article" className="project-card" delay={delay}>
    <div className="project-browser">
      <div className="browser-bar"><span className="browser-dots"><i/><i/><i/></span><span>{project.id} / preview</span><b>{project.language}</b></div>
      <a className="project-image" href={project.repository} target="_blank" rel="noreferrer">
        <img src={project.cover} alt={`${project.shortTitle} interface`} />
        <span>Open repository <Icon name="arrowUpRight" size={17}/></span>
      </a>
    </div>
    <div className="project-content">
      <div className="project-meta"><span>{project.type}</span><b>{project.index}</b></div>
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="project-impact"><span>Design intent</span><p>{project.impact}</p></div>
      <div className="tag-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
      <div className="project-links"><a href={project.repository} target="_blank" rel="noreferrer">Source code <Icon name="arrowRight" size={17}/></a><a href={`#gallery-${project.id}`}>View gallery</a></div>
    </div>
  </Reveal>;
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const filtered = useMemo(() => filter === 'All' ? projects : projects.filter((project) => project.category === filter), [filter]);
  return <section id="work" className="content-section section-shell">
    <Reveal><SectionHeading eyebrow="Selected work" title={<>Built to solve.<br/>Designed to last.</>} description="A focused selection of projects where architecture, usability, and practical problem-solving meet." /></Reveal>
    <Reveal className="project-filters" role="group" aria-label="Project filters">{filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} type="button">{item}<span>{item === 'All' ? projects.length : projects.filter((project) => project.category === item).length}</span></button>)}</Reveal>
    <div className="projects-grid">{filtered.map((project, index) => <ProjectCard project={project} delay={index * 90} key={project.id}/>)}</div>
  </section>;
}
