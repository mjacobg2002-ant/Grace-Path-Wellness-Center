import { pageMeta } from '../lib/meta';
import { iopPage } from '../lib/jsonld';
import { heroPreload } from '../components/Picture';
import { IOPPage } from '../pages/IOPPage';

export const meta = () => pageMeta('/iop', [iopPage()]);
export const links = () => [heroPreload('group-room')];

export default function Page() {
  return <IOPPage />;
}
