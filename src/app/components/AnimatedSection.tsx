/**
 * Gentle reveal-on-scroll without a motion library.
 *
 * Safety rules:
 *  - The server/prerendered HTML never hides anything.
 *  - After hydration, only elements that start BELOW the fold are hidden
 *    (class .reveal-pending), then revealed when scrolled into view.
 *  - Nothing is hidden when the visitor prefers reduced motion (the CSS for
 *    .reveal-pending lives inside @media (prefers-reduced-motion: no-preference)),
 *    or when IntersectionObserver is missing.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

export function AnimatedSection({ children, style, delay = 0 }: { children: ReactNode; style?: CSSProperties; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) return; // already on screen: never hide it

    el.classList.add('reveal-pending');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.style.transitionDelay = `${delay}s`;
            el.classList.add('reveal-in');
            el.classList.remove('reveal-pending');
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -60px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  );
}
