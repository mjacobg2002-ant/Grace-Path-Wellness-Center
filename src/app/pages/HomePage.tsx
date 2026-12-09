import { CalendarDays, HeartHandshake, MapPin, Stethoscope } from 'lucide-react';
import { site } from '../../content/site.ts';
import { licenseSentence, medicaidSentence } from '../../content/status.ts';
import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
import { ArrowLink, ButtonLink, CheckList, Container, Eyebrow, Grid, H2, H3, P, PageHero, Rule, Section } from '../components/ui';
import { ContactDetails, ServiceArea } from '../components/ContactInfo';
import { color, font } from '../theme';
import { iopServices, whoItIsFor } from '../../content/program.ts';

export function HomePage() {
  const p = site.program;
  const features = [
    {
      icon: <CalendarDays size={22} strokeWidth={1.5} />,
      title: 'More support than weekly therapy',
      desc: `${p.daysPerWeek} days a week, ${p.hoursPerDay} a day — at least ${p.minHoursPerWeek} hours of care each week, without a hospital stay.`,
    },
    {
      icon: <Stethoscope size={22} strokeWidth={1.5} />,
      title: 'Psychiatric care included',
      desc: 'A psychiatric nurse practitioner provides evaluations and medication management, often by telehealth.',
    },
    {
      icon: <HeartHandshake size={22} strokeWidth={1.5} />,
      title: 'Virginia Medicaid',
      desc: medicaidSentence(),
    },
    {
      icon: <MapPin size={22} strokeWidth={1.5} />,
      title: `One clinic in ${site.address.city}`,
      desc: `${site.directions.summary} ${site.directions.parking}`,
    },
  ];

  const steps = [
    { title: 'Call or send an inquiry', desc: 'Tell us a little about what is going on. You can call us yourself, or a provider can refer you.' },
    { title: 'Screening call', desc: `A clinician calls you back, usually within ${site.callbackTime}, to talk through whether the program fits.` },
    { title: 'Intake assessment', desc: 'We meet to understand your needs and goals. For Medicaid plans, we request approval for care before you start.' },
    {
      title: 'Start the program',
      desc: `A psychiatric provider completes an evaluation within ${p.psychEvalWithinHours} hours of your admission, and your plan is reviewed with you regularly.`,
    },
  ];

  return (
    <PageTransition>
      <PageHero
        tall
        image="hero-lounge"
        eyebrow={`Adult Mental Health · ${site.address.city}, ${site.address.regionName}`}
        title={
          <>
            Adult mental health intensive outpatient care in {site.address.city}, {site.address.regionName}
          </>
        }
        intro={
          <>
            {site.name} offers an intensive outpatient program (IOP) for adults whose mental health symptoms are getting in the way of work, home or daily life. Care
            is {p.daysPerWeek} days a week, {p.hoursPerDay} a day, at our clinic in {site.address.city}.
          </>
        }
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <ButtonLink to="/admissions" variant="light">
            How to get started
          </ButtonLink>
          <ButtonLink to="/admissions#coverage" variant="outline-light">
            Check your coverage
          </ButtonLink>
        </div>
      </PageHero>

      {/* Approach */}
      <Section labelledBy="approach-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <AnimatedSection>
              <Eyebrow>Our approach</Eyebrow>
              <H2 id="approach-heading">Structured care from a licensed clinical team</H2>
              <Rule />
              <P>
                An intensive outpatient program gives you more time with a care team than weekly therapy, while you keep living at home. You come to our clinic{' '}
                {p.daysPerWeek} days a week for group therapy, individual therapy and skills groups.
              </P>
              <P>
                The program is led by a licensed Clinical Director. Licensed clinicians run therapy and skills groups, and a psychiatric nurse practitioner provides
                psychiatric evaluations and medication management. With your permission, we work with your other doctors and therapists, and we can include family.
              </P>
              <P small style={{ color: color.muted }}>
                {licenseSentence()}
              </P>
              <div style={{ marginTop: '1.5rem' }}>
                <ArrowLink to="/about">About our team and approach</ArrowLink>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
                  gap: '1.5px',
                  backgroundColor: color.sand,
                  border: `1.5px solid ${color.sand}`,
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
              >
                {features.map((f) => (
                  <div key={f.title} style={{ backgroundColor: color.ivory, padding: '2rem 1.75rem' }}>
                    <div aria-hidden="true" style={{ color: color.sageText, marginBottom: '1rem' }}>
                      {f.icon}
                    </div>
                    <H3 style={{ fontSize: '1.25rem' }}>{f.title}</H3>
                    <p style={{ fontFamily: font.sans, fontSize: '0.92rem', color: color.muted, lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </Grid>
        </Container>
      </Section>

      {/* Program */}
      <Section tone="cream" labelledBy="program-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <AnimatedSection>
              <Eyebrow>The program</Eyebrow>
              <H2 id="program-heading">What the intensive outpatient program includes</H2>
              <P>Each person's plan is built around their needs and reviewed with them regularly. Length of stay is individualized, often several weeks.</P>
              <div style={{ marginTop: '1.5rem' }}>
                <ArrowLink to="/iop">Learn about the intensive outpatient program</ArrowLink>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <CheckList items={iopServices} />
            </AnimatedSection>
          </Grid>
        </Container>
      </Section>

      {/* Who it's for */}
      <Section labelledBy="who-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <AnimatedSection>
              <Eyebrow>Who we serve</Eyebrow>
              <H2 id="who-heading">Adults who need more than weekly therapy</H2>
              <P>
                The program is for adults {p.ageMinimum} and older. It is a mental health program. People who also use alcohol or drugs can take part when mental
                health is the main concern.
              </P>
              <div style={{ marginTop: '1.5rem' }}>
                <ArrowLink to="/iop#is-iop-right-for-me">Is IOP right for me?</ArrowLink>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <CheckList items={whoItIsFor} />
            </AnimatedSection>
          </Grid>
        </Container>
      </Section>

      {/* Getting started */}
      <Section tone="navy" labelledBy="start-heading">
        <Container>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <Eyebrow dark>Getting started</Eyebrow>
            <H2 id="start-heading" dark>
              How admission works
            </H2>
          </div>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))' }}>
            {steps.map((s, i) => (
              <li key={s.title} style={{ padding: '2rem', borderLeft: i > 0 ? '1px solid rgba(216,207,196,0.2)' : 'none' }}>
                <div aria-hidden="true" style={{ fontFamily: font.serif, fontSize: '3rem', fontWeight: 300, color: color.sageOnDark, lineHeight: 1, marginBottom: '1.25rem' }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <H3 dark style={{ fontSize: '1.35rem' }}>
                  {s.title}
                </H3>
                <p style={{ fontFamily: font.sans, fontSize: '0.95rem', color: color.ivoryOnDarkSoft, lineHeight: 1.75, margin: 0 }}>{s.desc}</p>
              </li>
            ))}
          </ol>
          <div style={{ height: '1px', backgroundColor: 'rgba(216,207,196,0.2)', margin: '3rem 0' }} />
          <p style={{ fontFamily: font.sans, fontSize: '1rem', color: color.ivoryOnDarkSoft, lineHeight: 1.75, textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
            {medicaidSentence()}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <ButtonLink to="/admissions" variant="light">
              Admissions and coverage
            </ButtonLink>
            <ButtonLink to="/faq" variant="outline-light">
              Read common questions
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* Service area + NAP */}
      <Section labelledBy="service-area">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <ServiceArea />
            <div>
              <ContactDetails />
              <div style={{ marginTop: '1.5rem' }}>
                <ArrowLink to="/contact">Map and directions</ArrowLink>
              </div>
            </div>
          </Grid>
        </Container>
      </Section>

      {/* CTA */}
      <Section tone="cream" border padding="clamp(3.5rem, 6vw, 5rem) clamp(1.25rem, 4vw, 2rem)" labelledBy="cta-heading">
        <Container style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '2rem' }}>
          <div>
            <H2 id="cta-heading" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', marginBottom: '0.75rem' }}>
              Ready to talk?
            </H2>
            <P style={{ margin: 0 }}>Call us or send a short message. A clinician will call you back, usually within {site.callbackTime}.</P>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <ButtonLink to="/contact">Contact us</ButtonLink>
            <ButtonLink to="/referral" variant="outline">
              Refer a client
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}
