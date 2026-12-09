import { type RouteConfig, index, route } from '@react-router/dev/routes';
import { pageRoutes } from '../content/routes.ts';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Generated from src/content/routes.ts. Dev-only routes (the style guide) are
 * never part of a production build. /outpatient stays routed while
 * showOutpatientPage is false only as a client-side redirect to /iop (the
 * host also sends a 301, see vercel.json).
 */
export default [
  ...pageRoutes
    .filter((r) => isDev || !r.devOnly)
    .map((r) => (r.path === '/' ? index(r.file) : route(r.path.slice(1), r.file))),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
