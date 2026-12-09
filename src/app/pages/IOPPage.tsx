import { site } from '../../content/site.ts';
import { programDetails, iopServices, whoItIsFor, whoItIsNotFor } from '../../content/program.ts';
import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
import { ButtonLink, CheckList, Container, Eyebrow, Fact, Grid, H2, H3, P, PageHero, Rule, Section } from '../components/ui';
import { CrisisResources } from '../components/Crisis';
import { Coverage } from '../components/Coverage';
import { color, font } from '../theme';

export function IOPPage() {
  const p = site.program;
  return (
    <PageTransition>
      <PageHero
        image="group-room"
        eyebrow="Our program"
        title="Intensive Outpatient Program (IOP) for adults"
        intro={`A structured mental health program at our ${site.address.city} clinic: ${p.daysPerWeek} days a week, ${p.hoursPerDay} a day, with group and individual therapy and psychiatric care.`}
      />

      {/* Overview + details */}
      <Section labelledBy="overview-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <AnimatedSection>
              <Eyebrow>Program overview</Eyebrow>
              <H2 id="overview-heading">More support than weekly therapy, without a hospital stay</H2>
              <Rule />
              <P>
                An intensive outpatient program (IOP) is a level of mental health care for adults who need more help than a weekly therapy appointment can give, but
                who do not need 24-hour care. You live at home and come to our clinic {p.daysPerWeek} days a week.
              </P>
              <P>
                Each week includes at least {p.minHoursPerWeek} hours of treatment: group therapy, individual therapy, and skills groups that draw on cognitive
                behavioral therapy (CBT) and dialectical behavior therapy (DBT). A psychiatric nurse practitioner provides psychiatric evaluations and medication
                management, often by telehealth.
              </P>
              <P>
                Your plan is built around you and reviewed with you regularly. How long you stay depends on your progress and needs — often several weeks. Before you
                finish, we plan your next step together.
              </P>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div style={{ backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '10px', padding: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
                <H3>Program details</H3>
                <dl style={{ margin: 0 }}>
                  {programDetails.map((d, i) => (
                    <div
                      key={d.label}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(110px, 38%) 1fr',
                        gap: '1rem',
                        padding: '0.9rem 0',
                        borderTop: i === 0 ? 'none' : `1px solid ${color.cream}`,
                      }}
                    >
                      <dt style={{ fontFamily: font.sans, fontSize: '0.75rem', fontWeight: 600, color: color.sageText, letterSpacing: '0.1em', textTransform: 'uppercase', paddingTop: '3px' }}>
                        {d.label}
                      </dt>
                      <dd style={{ fontFamily: font.sans, fontSize: '0.95rem', color: color.navy, lineHeight: 1.6, margin: 0 }}>
                        <Fact value={d.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </AnimatedSection>
          </Grid>
        </Container>
      </Section>

      {/* Services */}
      <Section tone="cream" labelledBy="services-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <div>
              <Eyebrow>What is included</Eyebrow>
              <H2 id="services-heading">Services in the program</H2>
              <P>
                Everything below is part of the intensive outpatient program. With your consent, we coordinate with the doctors and therapists you already see so
                everyone is working from the same plan.
              </P>
            </div>
            <CheckList items={iopServices} />
          </Grid>
        </Container>
      </Section>

      {/* Is IOP right for me? */}
      <Section id="is-iop-right-for-me" labelledBy="fit-heading">
        <Container>
          <Eyebrow>Finding the right level of care</Eyebrow>
          <H2 id="fit-heading">Is IOP right for me?</H2>
          <P style={{ marginBottom: '3rem' }}>
            A clinician will talk this through with you during a screening call. These lists can help you decide whether to reach out.
          </P>
          <Grid min="340px" gap="clamp(2rem, 5vw, 4rem)" style={{ alignItems: 'start' }}>
            <div>
              <H3>The program may be a good fit for</H3>
              <CheckList items={whoItIsFor} />
              <P small style={{ marginTop: '1.5rem' }}>
                People who also use alcohol or drugs can take part when mental health is the main concern.
              </P>
            </div>
            <div>
              <H3>The program is not the right fit for</H3>
              <ul style={{ fontFamily: font.sans, fontSize: '1rem', color: color.body, lineHeight: 1.7, paddingLeft: '1.2rem', margin: '0 0 1.75rem' }}>
                {whoItIsNotFor.map((item) => (
                  <li key={item} style={{ marginBottom: '0.6rem' }}>
                    {item}
                  </li>
                ))}
              </ul>
              <CrisisResources headingLevel="h3" heading="Need help right now?" />
            </div>
          </Grid>
        </Container>
      </Section>

      {/* Coverage */}
      <Section tone="navy" labelledBy="coverage-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <div>
              <Eyebrow dark>Coverage</Eyebrow>
              <H2 id="coverage-heading" dark>
                Paying for the program
              </H2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem' }}>
                <ButtonLink to="/admissions" variant="light">
                  How to get started
                </ButtonLink>
                <ButtonLink to="/contact" variant="outline-light">
                  Contact us
                </ButtonLink>
              </div>
            </div>
            <Coverage dark />
          </Grid>
        </Container>
      </Section>
    </PageTransition>
  );
}
