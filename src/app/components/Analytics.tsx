/**
 * Privacy-friendly analytics (Plausible), OFF by default.
 *
 * Turned on only when VITE_PLAUSIBLE_DOMAIN is set at build time. No cookies,
 * no cross-site tracking. Never loads on pages marked noAnalytics in
 * src/content/routes.ts (Contact, Admissions, Referral, Portal) and sends the
 * path only — never query strings, hashes, page titles or form contents.
 *
 * Do NOT add advertising or remarketing pixels (Meta Pixel, TikTok, LinkedIn
 * Insight, Google Ads), session replay, or heatmap tools to this site.
 * Health-related browsing on a clinic website is sensitive under HHS HIPAA
 * guidance on online tracking and the FTC Health Breach Notification Rule.
 */
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { routeByPath } from '../../content/routes.ts';

const DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
const SRC = (import.meta.env.VITE_PLAUSIBLE_SRC as string | undefined) ?? 'https://plausible.io/js/script.manual.js';

declare global {
  interface Window {
    plausible?: ((event: string, opts?: { u?: string }) => void) & { q?: unknown[] };
  }
}

export function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!DOMAIN) return;
    const r = routeByPath(pathname);
    if (!r || r.noAnalytics || !r.index) return;

    if (!document.querySelector('script[data-analytics]')) {
      window.plausible =
        window.plausible ||
        Object.assign((...args: unknown[]) => (window.plausible!.q = window.plausible!.q || []).push(args), {}) as never;
      const s = document.createElement('script');
      s.defer = true;
      s.src = SRC;
      s.dataset.domain = DOMAIN;
      s.dataset.analytics = 'plausible';
      document.head.appendChild(s);
    }
    // Path only, rebuilt on our own origin: no query string or hash.
    window.plausible?.('pageview', { u: `${window.location.origin}${r.path}` });
  }, [pathname]);

  return null;
}
