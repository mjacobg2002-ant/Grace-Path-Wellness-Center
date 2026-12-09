/**
 * ════════════════════════════════════════════════════════════════════════
 *  NOTICE OF PRIVACY PRACTICES — TEMPLATE. OWNER AND ATTORNEY MUST REVIEW
 *  AND APPROVE BEFORE LAUNCH.
 * ════════════════════════════════════════════════════════════════════════
 *  A plain-language NPP template for a mental health provider (HIPAA,
 *  45 CFR 164.520). Before launch, a healthcare attorney should confirm it
 *  matches Grace Path's actual practices, Virginia law, the 2024 HIPAA and
 *  42 CFR Part 2 rule changes, and any later federal changes. Fill the
 *  Privacy Officer and effective date in src/content/site.ts.
 */
import { Link } from 'react-router';
import { site } from '../../content/site.ts';
import { addressOneLine } from '../../content/status.ts';
import { pageMeta } from '../lib/meta';
import { LegalPage } from '../components/LegalPage';
import { Fact } from '../components/ui';
import { PhoneLink } from '../components/ContactInfo';

export const meta = () => pageMeta('/privacy-notice');

export default function Page() {
  return (
    <LegalPage
      eyebrow="Your privacy"
      title="Notice of Privacy Practices"
      intro="This notice describes how medical information about you may be used and disclosed and how you can get access to this information. Please review it carefully."
    >
      <p>
        <strong>Effective date:</strong> <Fact value={site.privacyNoticeEffectiveDate} />
      </p>
      <p>
        This notice applies to {site.legalName} ("{site.shortName}", "we", "us"), {addressOneLine}. If you have questions, contact our Privacy Officer:{' '}
        <Fact value={site.privacyOfficer.name} />, <PhoneLink phone={site.privacyOfficer.phone} />.
      </p>

      <h2>Our duties</h2>
      <ul>
        <li>We are required by law to keep your health information private and secure.</li>
        <li>We must give you this notice of our legal duties and privacy practices, and follow the notice that is currently in effect.</li>
        <li>We will tell you promptly if a breach happens that may have put the privacy or security of your information at risk.</li>
        <li>We will not use or share your information other than as described here unless you tell us we can in writing. You can change your mind at any time by telling us in writing.</li>
      </ul>

      <h2>How we may use and share your health information</h2>
      <h3>For your treatment</h3>
      <p>
        We use your information to provide your care, and we may share it with other professionals who are treating you — for example, our psychiatric provider, your
        primary care doctor, or a program you move to after you finish with us.
      </p>
      <h3>To get paid for your care</h3>
      <p>We may use and share your information to bill and get payment from Virginia Medicaid, your health plan, or others — for example, to ask your plan to approve treatment.</p>
      <h3>To run our practice</h3>
      <p>We may use and share your information to run our program, improve care, train staff, and meet licensing and quality requirements.</p>
      <h3>With people involved in your care</h3>
      <p>
        We may share information with a family member, friend or other person involved in your care if you agree, if you do not object when given the chance, or if
        you are not able to agree and we believe it is in your best interest — for example, in an emergency.
      </p>
      <h3>Business associates</h3>
      <p>We may share information with companies that provide services to us, such as billing or record systems. They must sign an agreement to protect your information.</p>

      <h2>Other ways we may share your information</h2>
      <p>The law allows or requires us to share information in some situations without your written permission. We share only what the law allows. These include:</p>
      <ul>
        <li>When required by federal, state or local law.</li>
        <li>To prevent or lessen a serious and imminent threat to your health or safety, or someone else's.</li>
        <li>To report suspected abuse, neglect or exploitation of a child or vulnerable adult, as Virginia law requires.</li>
        <li>For public health activities, such as preventing disease.</li>
        <li>
          For health oversight activities, such as audits, inspections and licensing by agencies like the Virginia Department of Behavioral Health and
          Developmental Services and the Virginia Department of Medical Assistance Services.
        </li>
        <li>In response to a court order, or a subpoena or other lawful process that meets the requirements of federal and Virginia law.</li>
        <li>For limited law enforcement purposes allowed by law.</li>
        <li>To coroners and medical examiners, and for organ and tissue donation.</li>
        <li>For workers' compensation claims, as the law allows.</li>
        <li>For research that has been approved through a process that protects your privacy.</li>
        <li>For special government functions, such as military, national security and protective services, as the law allows.</li>
      </ul>

      <h2>Uses that need your written permission</h2>
      <p>We will ask for your written permission (an authorization) before we:</p>
      <ul>
        <li>Use or share psychotherapy notes, except in the few cases the law allows.</li>
        <li>Use your information for marketing.</li>
        <li>Sell your information.</li>
        <li>Use or share it for any purpose not described in this notice.</li>
      </ul>
      <p>You may take back an authorization at any time in writing, except where we have already acted on it.</p>

      <h2>Substance use disorder treatment records (42 CFR Part 2)</h2>
      <p>
        This section applies if we receive substance use disorder treatment records about you from a program covered by federal rules at 42 CFR Part 2. Those
        records have extra protection. We will not use or share them, or testimony about them, in a civil, criminal, administrative or legislative proceeding
        against you unless you give specific written consent or a court issues an order that meets Part 2 requirements. Any other use or sharing of those records
        follows Part 2 and the consent you gave. Violations can be reported to the U.S. Department of Health and Human Services.
      </p>

      <h2>Virginia law</h2>
      <p>
        Virginia's Health Records Privacy Act (Code of Virginia § 32.1-127.1:03) also protects your health records and gives you rights to see and get copies of
        them. When Virginia law gives you more protection than federal law, we follow Virginia law. Clients of our program also have rights under the Virginia
        human rights regulations; see <Link to="/rights">your rights as a client</Link>.
      </p>

      <h2>Your rights</h2>
      <h3>Get a copy of your health records</h3>
      <p>
        You can ask to see or get a copy of your health records, on paper or electronically. Ask our Privacy Officer in writing. We will respond within the time
        the law requires, usually within 30 days. We may charge a reasonable, cost-based fee. In limited cases, the law allows us to deny part of a request — for
        example, if a licensed professional believes access is reasonably likely to endanger your life or safety or someone else's. If we deny your request, we
        will tell you why in writing and how to ask for a review.
      </p>
      <h3>Ask us to correct your records</h3>
      <p>You can ask us to correct information you think is wrong or incomplete. We may say no, but we will tell you why in writing within 60 days.</p>
      <h3>Ask for confidential communications</h3>
      <p>You can ask us to contact you in a specific way (for example, by cell phone only) or at a different address. We will agree to reasonable requests.</p>
      <h3>Ask us to limit what we use or share</h3>
      <p>
        You can ask us not to use or share certain information. We do not have to agree, except that if you pay for a service in full out of pocket, you can ask
        us not to share information about it with your health plan, and we will agree unless the law requires us to share it.
      </p>
      <h3>Get a list of those we have shared information with</h3>
      <p>
        You can ask for a list (an accounting) of the times we shared your information in the six years before your request, who we shared it with, and why. It
        will not include sharing for treatment, payment or operations, or sharing you asked us to make. One list a year is free.
      </p>
      <h3>Get a copy of this notice</h3>
      <p>You can ask for a paper copy of this notice at any time, even if you agreed to get it electronically.</p>
      <h3>Choose someone to act for you</h3>
      <p>If you have given someone medical power of attorney, or someone is your legal guardian or authorized representative, that person can use your rights.</p>

      <h2>How to make a request</h2>
      <p>
        Send requests in writing to our Privacy Officer at {site.legalName}, {addressOneLine}. You can also call <PhoneLink phone={site.privacyOfficer.phone} /> and
        we will help you.
      </p>

      <h2>How to file a complaint</h2>
      <p>If you think your privacy rights have been violated, you can file a complaint:</p>
      <ul>
        <li>
          <strong>With us:</strong> contact our Privacy Officer, <Fact value={site.privacyOfficer.name} />, at <PhoneLink phone={site.privacyOfficer.phone} />{' '}
          or by mail at the address above.
        </li>
        <li>
          <strong>With the U.S. Department of Health and Human Services Office for Civil Rights:</strong> online at{' '}
          <a href="https://www.hhs.gov/ocr/complaints/">www.hhs.gov/ocr/complaints</a>, by phone at 1-800-368-1019, or by mail to 200 Independence Avenue SW,
          Washington, DC 20201.
        </li>
      </ul>
      <p>We will not retaliate against you for filing a complaint.</p>

      <h2>Changes to this notice</h2>
      <p>
        We can change the terms of this notice, and the changes will apply to all information we have about you. The new notice will be available on request, at
        our office, and on this website.
      </p>
    </LegalPage>
  );
}
