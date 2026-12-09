import { pageMeta } from '../lib/meta';
import { ReferralPage } from '../pages/ReferralPage';

export const meta = () => pageMeta('/referral');

export default function Page() {
  return <ReferralPage />;
}
