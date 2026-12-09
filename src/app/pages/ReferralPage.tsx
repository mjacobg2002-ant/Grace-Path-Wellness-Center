import { FileText, Phone, Printer } from 'lucide-react';
import { Link } from 'react-router';
import { site, known } from '../../content/site.ts';
import { whoItIsFor, whoItIsNotFor } from '../../content/program.ts';
import { AUTHORIZATION_SENTENCE, licenseSentence } from '../../content/status.ts';
import { PageTransition } from '../components/PageTransition';
import { CheckList, Container, Eyebrow, Fact, Grid, H2, H3, P, PageHero, Section } from '../components/ui';
import { CrisisResources } from '../components/Crisis';
import { DetailRow, PhoneLink } from '../components/ContactInfo';
import { ReferralForm } from '../components/forms/ReferralForm';
import { color, font } from '../theme';

const partners = [
  { title: 'Hospitals and psychiatric units', desc: 'Adults stepping down after an inpatient psychiatric stay who still need structured care several days a week.' },
  { title: 'Partial hospitalization programs', desc: 'Clients ready to step down from a PHP to a few days a week of treatment.' },
  { title: 'Community Services Boards', desc: 'Including Prince William County Community Services and nearby CSBs, for adults who need more than outpatient services.' },
  { title: 'Therapists and psychiatric prescribers', desc: 'Clients whose symptoms are not improving enough with weekly sessions. We coordinate with you while they attend, with their consent.' },
  { title: 'Primary care', desc: 'Adults whose depression, anxiety or other mental health symptoms are affecting daily life and who need more than a referral to weekly therapy.' },
];

export function ReferralPage() {
  // Why the form is usually hidden: a referral includes the client's name,
  // date of birth and mental health concern (PHI). It can only be submitted
  // online to a HIPAA-compliant endpoint covered by a signed BAA. Until
  // site.referralFormEndpoint is set, referrals come in by phone or secure fax.
  const endpoint = site.referralFormEndpoint;
  const pdf = known(site.referralFormPdfUrl);

  return (
    <PageTransition>
      <PageHero
        eyebrow="For referring professionals"
        title="Refer a client to our adult IOP"
        intro={`${site.name} accepts referrals of adults ${site.program.ageMinimum} and older for our mental health intensive outpatient program in ${site.address.city}, Virginia. We aim to contact you within ${site.callbackTime}.`}
      />

      <Section labelledBy="send-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <div>
              <Eyebrow>Send a referral</Eyebrow>
              <H2 id="send-heading">How to refer</H2>
              {endpoint ? (
                <ReferralForm endpoint={endpoint} />
              ) : (
                <div style={{ backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '10px', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
                  <P>Please call our referral line or send the referral by secure fax. To protect client privacy, we do not accept referrals by email or web form.</P>
                  <dl style={{ margin: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {[
                      { icon: <Phone size={18} strokeWidth={1.5} />, label: 'Referral line', value: <PhoneLink phone={site.referralPhone} /> },
                      { icon: <Printer size={18} strokeWidth={1.5} />, label: 'Secure fax', value: <Fact value={site.fax} /> },
                      {
                        icon: <FileText size={18} strokeWidth={1.5} />,
                        label: 'Referral form',
                        value: pdf ? (
                          <a className="text-link" href={pdf} download>
                            Download the referral form (PDF)
                          </a>
                        ) : (
                          <Fact value={site.referralFormPdfUrl} />
                        ),
                      },
                    ].map((r) => (
                      <DetailRow key={r.label} icon={r.icon} label={r.label}>
                        {r.value}
                      </DetailRow>
                    ))}
                  </dl>
                  <P small style={{ margin: 0 }}>
                    Please call before faxing records so we can confirm the referral and the best way to send them.
                  </P>
                </div>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <H3>What happens next</H3>
                <ol style={{ fontFamily: font.sans, fontSize: '1rem', color: color.body, lineHeight: 1.75, paddingLeft: '1.2rem', margin: 0 }}>
                  <li>A clinician contacts the client for a screening call, usually within {site.callbackTime}.</li>
                  <li>If the program is a fit, the client completes an intake assessment.</li>
                  <li>{AUTHORIZATION_SENTENCE}</li>
                  <li>Our psychiatric provider completes an evaluation within {site.program.psychEvalWithinHours} hours of admission.</li>
                  <li>With the client's consent, we keep you informed and send a discharge plan when they finish.</li>
                </ol>
              </div>
              <CrisisResources headingLevel="h3" heading="Urgent or emergency needs" />
              <P small style={{ color: color.muted }}>
                {licenseSentence()}
              </P>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section tone="cream" labelledBy="partners-heading">
        <Container>
          <Eyebrow>Who refers to us</Eyebrow>
          <H2 id="partners-heading">Referral sources we work with</H2>
          <Grid min="280px" style={{ marginTop: '2rem' }}>
            {partners.map((a) => (
              <div key={a.title} style={{ backgroundColor: color.ivory, borderRadius: '8px', padding: '2rem', border: '1px solid rgba(216,207,196,0.7)' }}>
                <H3 style={{ fontSize: '1.3rem' }}>{a.title}</H3>
                <p style={{ fontFamily: font.sans, fontSize: '0.95rem', color: color.muted, lineHeight: 1.7, margin: 0 }}>{a.desc}</p>
              </div>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section labelledBy="criteria-heading">
        <Container>
          <Eyebrow>Referral criteria</Eyebrow>
          <H2 id="criteria-heading">Appropriate referrals</H2>
          <Grid min="340px" gap="clamp(2rem, 5vw, 4rem)" style={{ alignItems: 'start', marginTop: '1.5rem' }}>
            <div>
              <H3>Good fit</H3>
              <CheckList items={whoItIsFor} />
            </div>
            <div>
              <H3>Please refer elsewhere</H3>
              <ul style={{ fontFamily: font.sans, fontSize: '1rem', color: color.body, lineHeight: 1.7, paddingLeft: '1.2rem', margin: 0 }}>
                {whoItIsNotFor.map((i) => (
                  <li key={i} style={{ marginBottom: '0.6rem' }}>
                    {i}
                  </li>
                ))}
              </ul>
              <P small style={{ marginTop: '1rem' }}>
                Clients with co-occurring substance use are welcome when mental health is the primary concern. See the{' '}
                <Link className="text-link" to="/iop#is-iop-right-for-me">
                  full program criteria
                </Link>
                .
              </P>
            </div>
          </Grid>
        </Container>
      </Section>
    </PageTransition>
  );
}
