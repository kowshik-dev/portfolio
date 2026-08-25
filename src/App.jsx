import { useEffect, useMemo, useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AmbientEffects from './components/layout/AmbientEffects';
import PageIntro from './components/layout/PageIntro';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Journey from './components/sections/Journey';
import Projects from './components/sections/Projects';
import Gallery from './components/sections/Gallery';
import Github from './components/sections/Github';
import CommandCenter from './components/sections/CommandCenter';
import Contact from './components/sections/Contact';
import AiAssistant from './components/ai/AiAssistant';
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
