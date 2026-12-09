import { pageMeta } from '../lib/meta';
import { faqPage } from '../lib/jsonld';
import { faqItems } from '../../content/faq.ts';
import { FAQPage } from '../pages/FAQPage';

// FAQPage schema uses the exact same question/answer strings the page renders.
export const meta = () => pageMeta('/faq', [faqPage(faqItems)]);

export default function Page() {
  return <FAQPage />;
}
