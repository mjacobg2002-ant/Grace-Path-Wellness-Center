/**
 * OUTPATIENT PAGE — currently OFF (site.showOutpatientPage = false).
 *
 * Grace Path is applying for an intensive outpatient (IOP) license only, not
 * a separate outpatient therapy license. While the flag is false, /outpatient
 * redirects to /iop (301 in vercel.json, client-side in the route module)
 * and this page is not linked or listed in the sitemap.
 *
 * The copy below is written for mental health so it is accurate if the
 * service is licensed and the flag is turned on. Review it with the Clinical
 * Director before enabling.
 */
import { site } from '../../content/site.ts';
import { PageTransition } from '../components/PageTransition';
import { ArrowLink, ButtonLink, CheckList, Container, Eyebrow, Grid, H2, P, PageHero, Section } from '../components/ui';
import { Coverage } from '../components/Coverage';

export function OutpatientPage() {
  return (
    <PageTransition>
      <PageHero
        image="quiet-window"
        eyebrow="Our programs"
        title="Outpatient mental health services"
        intro={`Ongoing therapy for adults ${site.program.ageMinimum} and older at our ${site.address.city} clinic, including continued support after the intensive outpatient program.`}
      />
      <Section labelledBy="op-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <div>
              <Eyebrow>Outpatient care</Eyebrow>
              <H2 id="op-heading">Support at a pace that fits your life</H2>
              <P>
                Outpatient services are for adults who need regular mental health care but not the several-days-a-week structure of an intensive outpatient
                program. Many people continue here after finishing the IOP.
              </P>
              <ArrowLink to="/iop">Compare with the intensive outpatient program</ArrowLink>
            </div>
            <CheckList
              items={[
                'Individual therapy with a licensed clinician',
                'Skills-based groups for coping and managing emotions',
                'Coordination with your psychiatric provider and primary care',
                'A plan that is reviewed with you regularly',
              ]}
            />
          </Grid>
        </Container>
      </Section>
      <Section tone="cream" labelledBy="op-coverage">
        <Container narrow>
          <H2 id="op-coverage">Coverage</H2>
          <Coverage />
          <div style={{ marginTop: '2rem' }}>
            <ButtonLink to="/admissions">How to get started</ButtonLink>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}
