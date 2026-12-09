import { Navigate } from 'react-router';
import { site } from '../../content/site.ts';
import { pageMeta } from '../lib/meta';
import { OutpatientPage } from '../pages/OutpatientPage';

// While site.showOutpatientPage is false this route only redirects to /iop
// (the host also returns a 301; see vercel.json).
export const meta = () => (site.showOutpatientPage ? pageMeta('/outpatient') : [{ title: 'Redirecting…' }, { name: 'robots', content: 'noindex' }]);

export default function Page() {
  return site.showOutpatientPage ? <OutpatientPage /> : <Navigate to="/iop" replace />;
}
