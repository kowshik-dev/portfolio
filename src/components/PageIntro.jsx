import { useEffect, useState } from 'react';

export default function PageIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return <div className={`page-intro ${visible ? '' : 'is-complete'}`} aria-hidden="true">
    <div className="intro-mark"><span>K</span><b>KOWSHIK.DEV</b></div>
    <div className="intro-track"><i /></div>
    <small>Initializing product experience</small>
  </div>;
}
