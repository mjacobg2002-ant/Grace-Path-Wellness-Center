/**
 * ════════════════════════════════════════════════════════════════════════
 *  CLIENT RIGHTS SUMMARY — OWNER AND ATTORNEY MUST REVIEW BEFORE LAUNCH.
 * ════════════════════════════════════════════════════════════════════════
 *  Plain-language summary of rights under the Virginia DBHDS human rights
 *  regulations (12VAC35-115). It does not replace the full regulations or
 *  the written notice of rights clients receive at intake. Fill the human
 *  rights advocate in src/content/site.ts; those lines stay hidden until set.
 */
import { Link } from 'react-router';
import { site, known } from '../../content/site.ts';
import { pageMeta } from '../lib/meta';
import { LegalPage } from '../components/LegalPage';
import { PhoneLink } from '../components/ContactInfo';

export const meta = () => pageMeta('/rights');

export default function Page() {
  const advocateName = known(site.humanRightsAdvocate.name);
  const advocatePhone = known(site.humanRightsAdvocate.phone);
  return (
    <LegalPage
      eyebrow="Your rights"
      title="Your rights as a client"
      intro="As a client of our program, you have rights under the Virginia human rights regulations. Here is a short summary."
    >
      <p>
        Programs licensed by the Virginia Department of Behavioral Health and Developmental Services (DBHDS) must follow the human rights regulations in the Virginia
        Administrative Code at 12VAC35-115. You will get a written copy of your rights when you start the program, and staff will explain them.
      </p>

      <h2>Your rights include</h2>
      <ul>
        <li>To be treated with dignity and respect.</li>
        <li>To take part in decisions about your care, and to understand and agree to your treatment before it starts.</li>
        <li>To refuse treatment, and to be told what that may mean for you.</li>
        <li>To privacy, and to have your records kept confidential, shared only as the law allows.</li>
        <li>To see your records and ask for changes, as the law allows.</li>
        <li>To be free from abuse, neglect and exploitation.</li>
        <li>To have someone you choose help you speak up for yourself.</li>
        <li>To raise a concern or make a complaint without being punished or treated differently for doing so.</li>
      </ul>
      <p>
        You can read the full regulations at{' '}
        <a href="https://law.lis.virginia.gov/admincode/title12/agency35/chapter115/">law.lis.virginia.gov (12VAC35-115)</a>.
      </p>

      <h2>How to raise a concern with us</h2>
      <p>
        You can talk to any staff member or to our Clinical Director. You can also call us at <PhoneLink phone={site.phone} />. We will listen, look into your
        concern, and tell you what we will do, following the steps and time frames the regulations require.
      </p>

      <h2>Help from a human rights advocate</h2>
      <p>
        DBHDS human rights advocates help clients understand their rights and resolve complaints. They do not work for {site.shortName}. You can contact an
        advocate at any time, with or without talking to us first.
      </p>
      {(advocateName || advocatePhone) && (
        <p>
          The human rights advocate for our program is{advocateName ? ` ${advocateName}` : ''}
          {advocatePhone && (
            <>
              , who can be reached at <PhoneLink phone={site.humanRightsAdvocate.phone} />
            </>
          )}
          .
        </p>
      )}
      <p>
        You can also learn more about the DBHDS Office of Human Rights at <a href="https://dbhds.virginia.gov/">dbhds.virginia.gov</a>.
      </p>

      <h2>Your privacy rights</h2>
      <p>
        Our <Link to="/privacy-notice">Notice of Privacy Practices</Link> explains how we protect your health information and your rights under HIPAA and Virginia
        law.
      </p>

      <p>
        <em>Last updated {site.policiesLastUpdated}.</em>
      </p>
    </LegalPage>
  );
}
