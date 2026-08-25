import { useEffect, useRef, useState } from 'react';

export default function Reveal({ as: Tag = 'div', children, className = '', delay = 0, style, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.unobserve(node); }
    }, { threshold: 0.1, rootMargin: '0px 0px -30px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} {...props} style={{ '--reveal-delay': `${delay}ms`, ...style }}>{children}</Tag>;
}
