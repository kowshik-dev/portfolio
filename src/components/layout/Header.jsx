import { useEffect, useState } from 'react';
import Icon from '../ui/Icon';
import { navigation, person } from '../../data/portfolio';

export default function Header({ activeSection, progress }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  return <>
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#home" className="brand" aria-label="Kowshik home">KOWSHIK<span>.DEV</span></a>
        <div className="desktop-nav nav-links" aria-label="Desktop navigation links">
          {navigation.map((item) => <a key={item.href} href={item.href} className={activeSection === item.href.slice(1) ? 'active' : ''}>{item.label}</a>)}
        </div>
        <a className="nav-cta" href="#contact">Let&apos;s talk <Icon name="arrowUpRight" size={15}/></a>
        <button className="mobile-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}><Icon name={open ? 'close' : 'menu'} size={21}/></button>
      </nav>
      <div className={`nav-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="nav-links">{navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}</nav>
        <a className="mobile-email" href={`mailto:${person.email}`}>{person.email}<Icon name="arrowUpRight" size={16}/></a>
      </div>
      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  </>;
}
