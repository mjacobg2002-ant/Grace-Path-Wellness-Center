import { pageMeta } from '../lib/meta';
import { NotFoundContent } from '../pages/NotFoundPage';

// Prerendered at /404 and copied to /404.html by scripts/postbuild.mjs.
export const meta = () => pageMeta('/404');

export default function Page() {
  return <NotFoundContent />;
}
