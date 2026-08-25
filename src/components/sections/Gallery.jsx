import { useEffect, useState } from 'react';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { projects } from '../../data/portfolio';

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

  return <section id="gallery" className="section-wrap">
    <Reveal className="showcase-heading"><div><span className="section-kicker">Interface gallery</span><h2 className="section-title">The details behind each build.</h2></div><p>Explore real screens and workflows. Select any frame for a distraction-free, full-size view.</p></Reveal>
    <Reveal className="gallery-toolbar" role="tablist" aria-label="Project galleries">{projects.map((project, index) => <button id={`gallery-${project.id}`} key={project.id} type="button" role="tab" aria-selected={projectId === project.id} className={`tab-button ${projectId === project.id ? 'is-active' : ''}`} onClick={() => setProjectId(project.id)}><span>0{index + 1}</span><strong>{project.shortTitle}</strong><small>{project.gallery.length} screens · {project.language}</small></button>)}</Reveal>
    <Reveal className="gallery-panel">
      <header className="gallery-panel-head"><span>Interface archive / {activeProject.shortTitle}</span><span><i />Select a frame to expand</span></header>
      <div className="gallery-grid is-active" key={activeProject.id}>{activeProject.gallery.map((image, index) => <button type="button" className="gallery-item" data-index={String(index + 1).padStart(2, '0')} data-alt={image.title} key={image.src} onClick={() => setModal(index)} aria-label={`Open ${image.title}`}>
        <img src={image.src} alt={image.title} loading="lazy"/>
      </button>)}</div>
    </Reveal>
    {currentImage && <div className="lightbox is-open" role="dialog" aria-modal="true" aria-label="Project image viewer" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}>
      <button className="lightbox-close" type="button" onClick={() => setModal(null)} aria-label="Close viewer"><Icon name="close"/></button>
      <button className="lightbox-nav lightbox-prev" type="button" onClick={() => move(-1)} aria-label="Previous image"><Icon name="chevronLeft"/></button>
      <div className="lightbox-inner"><img src={currentImage.src} alt={currentImage.title}/><footer className="lightbox-info"><span className="lightbox-caption">{currentImage.title}</span><b className="lightbox-counter">{String(modal + 1).padStart(2, '0')} / {String(activeProject.gallery.length).padStart(2, '0')}</b></footer></div>
      <button className="lightbox-nav lightbox-next" type="button" onClick={() => move(1)} aria-label="Next image"><Icon name="chevronRight"/></button>
    </div>}
  </section>;
}
