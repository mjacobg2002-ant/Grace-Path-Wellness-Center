import { Link } from 'react-router';
import { site } from '../../content/site.ts';
import { pageMeta } from '../lib/meta';
import { LegalPage } from '../components/LegalPage';
import { EmailLink, PhoneLink } from '../components/ContactInfo';

export const meta = () => pageMeta('/accessibility');

export default function Page() {
  return (
    <LegalPage eyebrow="Accessibility" title="Accessibility statement">
      <p>
        {site.name} wants everyone to be able to use this website, including people who use screen readers, keyboard navigation, magnification or other assistive
        technology.
      </p>

      <h2>Our goal</h2>
      <p>
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. We check the site with automated accessibility tools and by hand, including
        keyboard-only use, and we fix problems we find.
      </p>
      <h2>What we have done</h2>
      <ul>
        <li>Every page can be used with a keyboard, with a visible focus outline and a "skip to main content" link.</li>
        <li>Text colors meet WCAG contrast ratios.</li>
        <li>Pages use headings, landmarks and labels so screen readers can move around easily.</li>
        <li>Form fields have labels, and errors are explained in text.</li>
        <li>Animation is turned off when your device asks for reduced motion, and content never depends on animation to appear.</li>
        <li>Directions are given in text as well as on the map.</li>
      </ul>
      <h2>Known limits</h2>
      <p>
        The map on our <Link to="/contact">contact page</Link> is provided by Google and may not be fully accessible. The same directions are written out in text on
        that page.
      </p>

      <h2>Report a barrier</h2>
      <p>
        If something on this website is hard to use, or you need information in a different format, please tell us. Call <PhoneLink phone={site.phone} /> or email{' '}
        <EmailLink email={site.email} />. Please tell us the page and what happened. We will follow up with you and work on a fix.
      </p>

      <h2>At our clinic</h2>
      <p>
        If you need an accommodation to visit our clinic or take part in the program — for example a sign language interpreter or materials in another format —
        tell us when you call. These aids are free. See our <Link to="/nondiscrimination">nondiscrimination notice</Link>.
      </p>

      <p>
        <em>Last updated {site.policiesLastUpdated}.</em>
      </p>
    </LegalPage>
  );
}
