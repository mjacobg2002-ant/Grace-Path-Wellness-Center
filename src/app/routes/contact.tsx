import { pageMeta } from '../lib/meta';
import { medicalClinic } from '../lib/jsonld';
import { ContactPage } from '../pages/ContactPage';

export const meta = () => pageMeta('/contact', [medicalClinic()]);

export default function Page() {
  return <ContactPage />;
}
