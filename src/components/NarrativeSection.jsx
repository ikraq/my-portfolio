import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-reactive section narrative wrapper applying spring-eased viewport entrance
 * and exposing live section visibility fraction (--reveal-progress) via CSS custom properties.
 */
const NarrativeSection = ({ id, children, index = 0 }) => {
  const wrapRef = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setEntered(true);
          }
          el.style.setProperty('--reveal-ratio', entry.intersectionRatio.toFixed(2));
        }
      },
      { threshold: [0.05, 0.2, 0.45, 0.7] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      data-narrative-id={id}
      data-order-index={index}
      className={`narrative-shell ${entered ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  );
};

export default NarrativeSection;
