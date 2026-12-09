import { pageMeta } from '../lib/meta';
import { PatientPortalPage } from '../pages/PatientPortalPage';

export const meta = () => pageMeta('/portal');

export default function Page() {
  return <PatientPortalPage />;
}
