import { pageMeta } from '../lib/meta';
import { StyleGuidePage } from '../pages/StyleGuidePage';

export const meta = () => pageMeta('/style-guide');

export default function Page() {
  return <StyleGuidePage />;
}
