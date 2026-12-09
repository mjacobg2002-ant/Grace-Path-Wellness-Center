import { site, isTodo } from '../../content/site.ts';
import { licenseSentence, medicaidSentence } from '../../content/status.ts';
import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
import { ButtonLink, Container, Eyebrow, Grid, H2, H3, P, PageHero, Rule, Section } from '../components/ui';
import { color, font } from '../theme';

const values = [
  {
    title: 'Respect',
    desc: 'We treat every person with dignity. You are a partner in your care, and your goals shape your plan.',
  },
  {
    title: 'Evidence-informed care',
    desc: 'Our therapy and skills groups draw on approaches with research support, such as cognitive behavioral therapy (CBT) and dialectical behavior therapy (DBT) skills.',
  },
  {
    title: 'Privacy',
    desc: 'We protect your health information as required by HIPAA and Virginia law, and share it only as our Notice of Privacy Practices describes.',
  },
  {
    title: 'Connected care',
    desc: 'With your consent, we work with your other doctors, therapists and family, and we plan your next step before you finish the program.',
  },
];

export function AboutPage() {
  const director = site.clinicalDirector;
  const showDirector = !isTodo(director.name);

  return (
    <PageTransition>
      <PageHero
        image="quiet-window"
        eyebrow="About us"
        title={`About ${site.name}`}
        intro={`An adult mental health intensive outpatient program in ${site.address.city}, Virginia, serving Prince William County and nearby communities in ${site.serviceArea.region}.`}
      />

      <Section labelledBy="mission-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <AnimatedSection>
              <Eyebrow>Who we are</Eyebrow>
              <H2 id="mission-heading">Focused, structured mental health care for adults</H2>
              <Rule />
              <P>
                {site.name} provides one service: an intensive outpatient program for adults whose mental health symptoms are making work, home or daily life hard.
                The program sits between weekly therapy and hospital-level care.
              </P>
              <P>
                Clients come to our clinic {site.program.daysPerWeek} days a week for group therapy, individual therapy, skills groups and psychiatric care. We are a
                mental health program. People who also use alcohol or drugs can take part when mental health is the main concern.
              </P>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div style={{ backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '10px', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
                <H3>Licensing and coverage</H3>
                <P>{licenseSentence()}</P>
                <P style={{ marginBottom: 0 }}>{medicaidSentence()}</P>
              </div>
            </AnimatedSection>
          </Grid>
        </Container>
      </Section>

      <Section tone="cream" labelledBy="team-heading">
        <Container>
          <Eyebrow>Our team</Eyebrow>
          <H2 id="team-heading">Who provides your care</H2>
          <Grid min="260px" style={{ marginTop: '2rem' }}>
            {[
              { title: 'Clinical Director', desc: 'A licensed mental health professional (licensed professional counselor, clinical social worker, marriage and family therapist, or clinical psychologist) who leads the program.' },
              { title: 'Licensed clinicians', desc: 'Lead group therapy, individual therapy and skills groups, and work with you on your treatment plan.' },
              { title: 'Psychiatric nurse practitioner', desc: 'Provides psychiatric evaluations and medication management, often by telehealth.' },
            ].map((t) => (
              <div key={t.title} style={{ backgroundColor: color.ivory, borderRadius: '8px', padding: '2rem', border: '1px solid rgba(216,207,196,0.7)' }}>
                <H3 style={{ fontSize: '1.3rem' }}>{t.title}</H3>
                <p style={{ fontFamily: font.sans, fontSize: '0.95rem', color: color.muted, lineHeight: 1.7, margin: 0 }}>{t.desc}</p>
              </div>
            ))}
          </Grid>

          {/* Shown only once the Clinical Director's name is set in site.ts. */}
          {showDirector && (
            <div style={{ marginTop: '3rem', backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '10px', padding: 'clamp(1.5rem, 3vw, 2.5rem)', maxWidth: '760px' }}>
              <H3 style={{ marginBottom: '0.25rem' }}>
                {director.name}
                {!isTodo(director.credential) && `, ${director.credential}`}
              </H3>
              <p style={{ fontFamily: font.sans, fontSize: '0.8rem', fontWeight: 600, color: color.sageText, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 1rem' }}>Clinical Director</p>
              {!isTodo(director.bio) && <P style={{ margin: 0 }}>{director.bio}</P>}
            </div>
          )}
        </Container>
      </Section>

      <Section labelledBy="values-heading">
        <Container>
          <Eyebrow>Our values</Eyebrow>
          <H2 id="values-heading">What guides our work</H2>
          <Grid min="260px" style={{ marginTop: '2rem' }}>
            {values.map((v) => (
              <div key={v.title} style={{ borderTop: `1px solid ${color.sage}`, paddingTop: '1.5rem' }}>
                <H3 style={{ fontSize: '1.3rem' }}>{v.title}</H3>
                <p style={{ fontFamily: font.sans, fontSize: '0.95rem', color: color.muted, lineHeight: 1.75, margin: 0 }}>{v.desc}</p>
              </div>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section tone="cream" border padding="clamp(3.5rem, 6vw, 5rem) clamp(1.25rem, 4vw, 2rem)" labelledBy="about-cta">
        <Container style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '2rem' }}>
          <div>
            <H2 id="about-cta" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', marginBottom: '0.75rem' }}>
              Questions about the program?
            </H2>
            <P style={{ margin: 0 }}>We are glad to talk through whether it is a good fit for you or someone you care about.</P>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <ButtonLink to="/admissions">How to get started</ButtonLink>
            <ButtonLink to="/referral" variant="outline">
              Refer a client
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}
