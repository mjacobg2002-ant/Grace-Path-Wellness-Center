import { Link } from 'react-router';
import { site } from '../../content/site.ts';
import { AUTHORIZATION_SENTENCE } from '../../content/status.ts';
import { PageTransition } from '../components/PageTransition';
import { ButtonLink, Container, Eyebrow, Grid, H2, H3, P, PageHero, Section } from '../components/ui';
import { Coverage } from '../components/Coverage';
import { CrisisResources } from '../components/Crisis';
import { ContactDetails, PhoneLink } from '../components/ContactInfo';
import { color, font } from '../theme';

/*
 * Note: there is intentionally no online intake form or "secure intake
 * portal" link on this page. Add one only once a HIPAA-compliant intake
 * platform with a signed Business Associate Agreement is in place.
 */
export function AdmissionsPage() {
  const p = site.program;
  const steps = [
    {
      title: 'Reach out',
      desc: (
        <>
          Call us at <PhoneLink phone={site.phone} /> or <Link className="text-link" to="/contact">send a short message</Link>. A doctor, therapist, hospital or
          Community Services Board can also <Link className="text-link" to="/referral">refer you</Link>. You do not need a referral to call.
        </>
      ),
    },
    {
      title: 'Screening call',
      desc: `A clinician calls you back, usually within ${site.callbackTime}. They will ask a few questions about what is going on and talk through whether the program is a good fit. If it is not, they can suggest other options.`,
    },
    {
      title: 'Intake assessment',
      desc: `You meet with a clinician to talk about your needs, your history, and your goals. ${AUTHORIZATION_SENTENCE}`,
    },
    {
      title: 'Psychiatric evaluation',
      desc: `After you start the program, our psychiatric provider completes an evaluation within ${p.psychEvalWithinHours} hours of your admission. This visit may be by telehealth.`,
    },
    {
      title: 'Regular review of your plan',
      desc: 'Your treatment plan is built with you and reviewed with you regularly, so it keeps matching what you need.',
    },
    {
      title: 'Planning your next step',
      desc: 'Before you finish, we make a discharge plan with you for the next level of care — for example weekly therapy and ongoing psychiatric care — and help connect you to it.',
    },
  ];

  return (
    <PageTransition>
      <PageHero
        eyebrow="Getting started"
        title="Admissions & coverage"
        intro={`How to start our adult mental health intensive outpatient program in ${site.address.city}, what happens at each step, and how Virginia Medicaid coverage works.`}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <ButtonLink to="/contact" variant="light">
            Contact admissions
          </ButtonLink>
          <ButtonLink to="#coverage" href="#coverage" variant="outline-light">
            Coverage
          </ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="steps-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <div>
              <Eyebrow>Step by step</Eyebrow>
              <H2 id="steps-heading">What to expect</H2>
              <ol style={{ listStyle: 'none', padding: 0, margin: '2rem 0 0' }}>
                {steps.map((s, i) => (
                  <li key={s.title} style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: '1rem', paddingBottom: '1.75rem' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        border: `1px solid ${color.sage}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: font.serif,
                        fontSize: '1.2rem',
                        color: color.navy,
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <H3 style={{ fontSize: '1.3rem', marginBottom: '0.4rem' }}>
                        <span className="sr-only">Step {i + 1}: </span>
                        {s.title}
                      </H3>
                      <p style={{ fontFamily: font.sans, fontSize: '1rem', color: color.body, lineHeight: 1.75, margin: 0 }}>{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '10px', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
                <H3>Contact admissions</H3>
                <ContactDetails />
              </div>
              <CrisisResources headingLevel="h3" />
              <div style={{ backgroundColor: color.cream, borderRadius: '10px', padding: '1.5rem' }}>
                <H3 style={{ fontSize: '1.2rem' }}>Your privacy</H3>
                <P small style={{ margin: 0 }}>
                  We protect your health information as required by HIPAA. Our{' '}
                  <Link className="text-link" to="/privacy-notice">
                    Notice of Privacy Practices
                  </Link>{' '}
                  explains how your information may be used and shared, and your rights. You can also read{' '}
                  <Link className="text-link" to="/rights">
                    your rights as a client
                  </Link>
                  .
                </P>
              </div>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section tone="cream" id="coverage" labelledBy="coverage-heading">
        <Container narrow>
          <Eyebrow>Coverage</Eyebrow>
          <H2 id="coverage-heading">Virginia Medicaid, Medicare and other coverage</H2>
          <Coverage />
        </Container>
      </Section>
    </PageTransition>
  );
}
