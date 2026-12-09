import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, useRouteError, type LinksFunction } from 'react-router';
import type { ReactNode } from 'react';
import interWoff2 from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
import cormorantWoff2 from '@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2?url';
import '../styles/index.css';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Analytics } from './components/Analytics';
import { NotFoundContent } from './pages/NotFoundPage';
import { color } from './theme';

export const links: LinksFunction = () => [
  { rel: 'preload', href: interWoff2, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'preload', href: cormorantWoff2, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'icon', href: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'manifest', href: '/site.webmanifest' },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        {/* Placeholder filled with per-page script hashes by scripts/postbuild.mjs.
            Rendered by React (not injected afterwards) so hydration matches. */}
        {import.meta.env.PROD && <meta httpEquiv="Content-Security-Policy" content="__CSP__" />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content={color.navy} />
        <meta name="format-detection" content="telephone=no" />
        <Meta />
        <Links />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        {children}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Shell>
      <Outlet />
      <Analytics />
    </Shell>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <Shell>
        <NotFoundContent />
      </Shell>
    );
  }
  return (
    <Shell>
      <div style={{ padding: '6rem 2rem', maxWidth: '760px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond Variable', Georgia, serif", fontWeight: 400, fontSize: '2.5rem' }}>Something went wrong</h1>
        <p>Please reload the page. If you need help now, call or text 988, or call 911.</p>
      </div>
    </Shell>
  );
}
