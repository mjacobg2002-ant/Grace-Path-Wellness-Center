/**
 * Short fade when moving between pages in the browser. The first page load is
 * never animated (it would delay Largest Contentful Paint), and the fade is
 * CSS-only inside @media (prefers-reduced-motion: no-preference).
 */
import { useEffect, useState, type ReactNode } from 'react';

let hasNavigated = false;

export function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return <div className={animate ? 'page-fade' : undefined}>{children}</div>;
}
