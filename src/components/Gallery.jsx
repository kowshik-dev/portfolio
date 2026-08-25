import { useEffect, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolio';

export default function Gallery() {
  const [projectId, setProjectId] = useState(projects[0].id);
  const [modal, setModal] = useState(null);
  const activeProject = projects.find((project) => project.id === projectId) || projects[0];

  useEffect(() => {
    if (modal === null) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setModal(null);
      if (event.key === 'ArrowRight') setModal((value) => (value + 1) % activeProject.gallery.length);
      if (event.key === 'ArrowLeft') setModal((value) => (value - 1 + activeProject.gallery.length) % activeProject.gallery.length);
    };
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onKey);
    return () => { document.body.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); };
  }, [modal, activeProject.gallery.length]);

  const move = (direction) => setModal((value) => (value + direction + activeProject.gallery.length) % activeProject.gallery.length);
  const currentImage = modal === null ? null : activeProject.gallery[modal];

  return <section id="gallery" className="content-section section-shell">
    <Reveal><SectionHeading eyebrow="Interface gallery" title={<>The details behind<br/>each build.</>} description="Explore real screens and workflows. Select any frame for a distraction-free, full-size view." /></Reveal>
    <Reveal className="gallery-tabs" role="tablist" aria-label="Project galleries">{projects.map((project, index) => <button id={`gallery-${project.id}`} key={project.id} type="button" role="tab" aria-selected={projectId === project.id} className={projectId === project.id ? 'active' : ''} onClick={() => setProjectId(project.id)}><span>0{index + 1}</span><div><strong>{project.shortTitle}</strong><small>{project.gallery.length} screens · {project.language}</small></div></button>)}</Reveal>
    <Reveal className="gallery-frame">
      <header><span>Interface archive / {activeProject.shortTitle}</span><span><i />Select a frame to expand</span></header>
      <div className="gallery-grid" key={activeProject.id}>{activeProject.gallery.map((image, index) => <button type="button" className={index === 0 ? 'featured' : ''} key={image.src} onClick={() => setModal(index)} aria-label={`Open ${image.title}`}>
        <img src={image.src} alt={image.title} loading="lazy"/><span className="gallery-index">{String(index + 1).padStart(2, '0')}</span><span className="gallery-caption">{image.title}<Icon name="arrowUpRight" size={16}/></span>
      </button>)}</div>
    </Reveal>
    {currentImage && <div className="image-modal" role="dialog" aria-modal="true" aria-label="Project image viewer" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}>
      <button className="modal-close" type="button" onClick={() => setModal(null)} aria-label="Close viewer"><Icon name="close"/></button>
      <button className="modal-nav prev" type="button" onClick={() => move(-1)} aria-label="Previous image"><Icon name="chevronLeft"/></button>
      <div className="modal-content"><img src={currentImage.src} alt={currentImage.title}/><footer><span>{currentImage.title}</span><b>{String(modal + 1).padStart(2, '0')} / {String(activeProject.gallery.length).padStart(2, '0')}</b></footer></div>
      <button className="modal-nav next" type="button" onClick={() => move(1)} aria-label="Next image"><Icon name="chevronRight"/></button>
    </div>}
  </section>;
}
