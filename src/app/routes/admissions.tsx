import { pageMeta } from '../lib/meta';
import { AdmissionsPage } from '../pages/AdmissionsPage';

export const meta = () => pageMeta('/admissions');

export default function Page() {
  return <AdmissionsPage />;
}
