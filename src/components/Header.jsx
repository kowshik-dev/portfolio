import { useEffect, useState } from 'react';
import Icon from './Icon';
import { navigation, person } from '../data/portfolio';

export default function Header({ activeSection, progress }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [activeSection]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  return <>
    <header className="site-header">
      <a href="#home" className="brand" aria-label="Kowshik home"><span>K</span><b>KOWSHIK.DEV</b></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => <a key={item.href} href={item.href} className={activeSection === item.href.slice(1) ? 'active' : ''}>{item.label}</a>)}
      </nav>
      <a className="header-contact" href={`mailto:${person.email}`}>Let&apos;s talk <Icon name="arrowUpRight" size={16}/></a>
      <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}><Icon name={open ? 'close' : 'menu'} size={21}/></button>
      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
    </header>
    <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
      <nav>{navigation.map((item, index) => <a key={item.href} href={item.href}><span>0{index + 1}</span>{item.label}</a>)}</nav>
      <a className="mobile-email" href={`mailto:${person.email}`}>{person.email}<Icon name="arrowUpRight"/></a>
    </div>
  </>;
}
