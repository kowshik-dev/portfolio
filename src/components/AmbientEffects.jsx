import { useEffect } from 'react';

export default function AmbientEffects() {
  useEffect(() => {
    const onPointerMove = (event) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
      const surface = event.target.closest?.('[data-spotlight]');
      if (!surface) return;
      const bounds = surface.getBoundingClientRect();
      surface.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
      surface.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return <>
    <div className="ambient-grid" aria-hidden="true" />
    <div className="pointer-light" aria-hidden="true" />
    <div className="noise" aria-hidden="true" />
  </>;
}
