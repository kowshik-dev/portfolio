import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Github from './components/Github';
import Footer from './components/Footer';
import useActiveSection from './hooks/useActiveSection';

const sectionIds = ['home', 'about', 'journey', 'work', 'gallery', 'github'];

export default function App() {
  const ids = useMemo(() => sectionIds, []);
  const activeSection = useActiveSection(ids);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    const onPointer = (event) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', onPointer); };
  }, []);

  return <div className="app">
    <div className="noise" aria-hidden="true"/><div className="pointer-light" aria-hidden="true"/>
    <Header activeSection={activeSection} progress={progress}/>
    <main><Hero/><About/><Journey/><Projects/><Gallery/><Github/></main>
    <Footer/>
  </div>;
}
