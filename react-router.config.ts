import type { Config } from '@react-router/dev/config';
import { prerenderPaths } from './src/content/routes.ts';

/**
 * Static prerendering: every public route is rendered to its own
 * dist/client/<path>/index.html at build time (complete text, headings,
 * links, metadata and JSON-LD), then hydrated in the browser.
 * No server runtime is needed.
 */
export default {
  appDirectory: 'src/app',
  buildDirectory: 'dist',
  ssr: false,
  prerender: prerenderPaths(),
} satisfies Config;
