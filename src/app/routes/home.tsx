import { pageMeta } from '../lib/meta';
import { medicalClinic } from '../lib/jsonld';
import { heroPreload } from '../components/Picture';
import { HomePage } from '../pages/HomePage';

export const meta = () => pageMeta('/', [medicalClinic()]);
export const links = () => [heroPreload('hero-lounge')];

export default function Page() {
  return <HomePage />;
}
