import { pageMeta } from '../lib/meta';
import { heroPreload } from '../components/Picture';
import { AboutPage } from '../pages/AboutPage';

export const meta = () => pageMeta('/about');
export const links = () => [heroPreload('quiet-window')];

export default function Page() {
  return <AboutPage />;
}
