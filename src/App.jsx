import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Github from './components/Github';
import CommandCenter from './components/CommandCenter';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AmbientEffects from './components/AmbientEffects';
import PageIntro from './components/PageIntro';
import AiAssistant from './components/AiAssistant';
import useActiveSection from './hooks/useActiveSection';
import usePortfolioApi from './hooks/usePortfolioApi';

const sectionIds = ['home', 'about', 'journey', 'work', 'gallery', 'stack', 'github', 'contact'];

export default function App() {
  const ids = useMemo(() => sectionIds, []);
  const activeSection = useActiveSection(ids);
  const [progress, setProgress] = useState(0);
  const system = usePortfolioApi();

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const target = window.location.hash.slice(1);
    if (!target) return undefined;
    const timer = window.setTimeout(() => document.getElementById(target)?.scrollIntoView(), 350);
    return () => window.clearTimeout(timer);
  }, []);

  return <div className="app-shell">
    <PageIntro />
    <AmbientEffects />
    <Header activeSection={activeSection} progress={progress}/>
    <main><Hero system={system}/><About/><Journey/><Projects/><Gallery/><CommandCenter system={system}/><Github/><Contact apiLive={system.live} databaseOnline={system.health.database === 'connected'}/></main>
    <Footer/>
    <AiAssistant/>
  </div>;
}
