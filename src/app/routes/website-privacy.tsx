/**
 * ════════════════════════════════════════════════════════════════════════
 *  WEBSITE PRIVACY POLICY — OWNER AND ATTORNEY MUST REVIEW BEFORE LAUNCH.
 * ════════════════════════════════════════════════════════════════════════
 *  Must stay accurate to what the site actually does. If analytics, a form
 *  service or any embed changes, update this page in the same change.
 */
import { Link } from 'react-router';
import { site } from '../../content/site.ts';
import { addressOneLine } from '../../content/status.ts';
import { pageMeta } from '../lib/meta';
import { LegalPage } from '../components/LegalPage';
import { Fact } from '../components/ui';
import { EmailLink, PhoneLink } from '../components/ContactInfo';

export const meta = () => pageMeta('/website-privacy');

const analyticsOn = Boolean(import.meta.env.VITE_PLAUSIBLE_DOMAIN);

export default function Page() {
  return (
    <LegalPage
      eyebrow="Your privacy"
      title="Website privacy policy"
      intro={`How this website handles information. For how we protect your health information as a client, see our Notice of Privacy Practices.`}
    >
      <h2>The short version</h2>
      <ul>
        <li>We collect only what you choose to type into a form, plus basic technical information every website receives.</li>
        <li>We never sell what you type, and we never use it for advertising.</li>
        <li>This site has no advertising pixels, retargeting, or session recording.</li>
      </ul>

      <h2>What we collect</h2>
      <h3>Information you give us</h3>
      <p>
        The contact form asks for your name, phone number, email address, how and when you prefer to be contacted, and an optional short message. Please don't
        include medical details. We use this information only to contact you about your request. Form messages are delivered to us by{' '}
        <Fact value={site.formServiceName} />, which is required to protect them.
      </p>
      <h3>Technical information</h3>
      <p>
        Like all websites, our hosting provider automatically receives basic technical information when you visit, such as your IP address, browser type, and the
        page you asked for. It is used to deliver the site and keep it secure.
      </p>
      <h3>Analytics</h3>
      <p>
        {analyticsOn
          ? 'We use Plausible Analytics to count visits to general information pages. It does not use cookies, does not collect personal information, and does not track you across other websites. It never runs on our contact, admissions, referral or portal pages, and it never receives anything you type into a form.'
          : 'This website does not currently use analytics. If we add it, we will use a privacy-friendly tool that does not use cookies or track you across websites, and we will update this policy first.'}
      </p>

      <h2>Cookies</h2>
      <p>
        This website does not set cookies. The map on our <Link to="/contact">contact page</Link> is provided by Google; when it loads, Google may set its own
        cookies under Google's privacy policy. You can use the written directions on that page instead.
      </p>

      <h2>Email and text</h2>
      <p>Regular email and text messages are not fully secure. Please don't send medical details by email or text. A clinician will talk with you privately.</p>

      <h2>Children</h2>
      <p>Our program serves adults 18 and older. This website is not meant for children under 13, and we do not knowingly collect information from them.</p>

      <h2>Your health information</h2>
      <p>
        If you become a client, your health information is protected by HIPAA and Virginia law as described in our{' '}
        <Link to="/privacy-notice">Notice of Privacy Practices</Link>.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about this policy? Call <PhoneLink phone={site.phone} />, email <EmailLink email={site.email} />, or write to {site.legalName}, {addressOneLine}.
      </p>
      <p>
        <em>Last updated {site.policiesLastUpdated}.</em>
      </p>
    </LegalPage>
  );
}
