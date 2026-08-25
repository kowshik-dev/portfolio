import { useMemo, useState } from 'react';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { projects } from '../../data/portfolio';

const filters = ['All', ...new Set(projects.map((project) => project.category))];

function ProjectCard({ project, delay }) {
  return <Reveal as="article" className="project-card" delay={delay} data-spotlight>
    <div className="project-preview">
      <div className="project-windowbar"><span className="window-dots"><i/><i/><i/></span><span>{project.id}.preview / production</span><b className="project-language">{project.language}</b></div>
      <a className="project-thumb" href={project.repository} target="_blank" rel="noreferrer">
        <img src={project.cover} alt={`${project.shortTitle} interface`} />
        <span className="project-preview-action">Open repository <b>↗</b></span>
      </a>
    </div>
    <div className="project-body">
      <div className="project-card-topline"><span className="project-meta">{project.type}</span><b className="project-index">{project.index}</b></div>
      <h3>{project.title}</h3><p>{project.description}</p>
      <p className="project-impact"><strong>Design intent:</strong> {project.impact}</p>
      <div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
      <div className="project-footer"><a className="project-link" href={project.repository} target="_blank" rel="noreferrer">Source code <Icon name="arrowRight" size={16}/></a><a className="project-link project-link-muted" href="#gallery">View gallery <span>↗</span></a></div>
    </div>
  </Reveal>;
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const filtered = useMemo(() => filter === 'All' ? projects : projects.filter((project) => project.category === filter), [filter]);
  return <section id="work" className="section-wrap">
    <Reveal className="showcase-heading"><div><span className="section-kicker">Selected work</span><h2 className="section-title">Built to solve. Designed to last.</h2></div><p>A focused selection of projects where architecture, usability, and practical problem-solving meet.</p></Reveal>
    <Reveal className="project-filterbar" role="group" aria-label="Project filters">{filters.map((item) => <button key={item} className={filter === item ? 'is-active' : ''} onClick={() => setFilter(item)} type="button">{item}<span>{item === 'All' ? projects.length : projects.filter((project) => project.category === item).length}</span></button>)}</Reveal>
    <div className="projects-grid">{filtered.map((project, index) => <ProjectCard project={project} delay={index * 90} key={project.id}/>)}</div>
  </section>;
}
