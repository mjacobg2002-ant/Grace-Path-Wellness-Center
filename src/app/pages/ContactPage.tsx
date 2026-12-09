import { site } from '../../content/site.ts';
import { PageTransition } from '../components/PageTransition';
import { Container, Eyebrow, Grid, H2, H3, PageHero, Section } from '../components/ui';
import { ContactDetails, Directions, MapEmbed, PhoneLink, ServiceArea } from '../components/ContactInfo';
import { CrisisResources } from '../components/Crisis';
import { ContactForm } from '../components/forms/ContactForm';
import { color } from '../theme';

export function ContactPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title={`Contact & directions`}
        intro={
          <>
            Call us at <PhoneLink phone={site.phone} className="text-link on-dark" /> or send a short message below. A clinician will call you back, usually within{' '}
            {site.callbackTime}.
          </>
        }
      />

      <Section labelledBy="message-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <div>
              <Eyebrow>Send a message</Eyebrow>
              <H2 id="message-heading">Ask us to call you</H2>
              <ContactForm />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div style={{ backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '10px', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
                <H3>{site.name}</H3>
                <ContactDetails />
              </div>
              <CrisisResources headingLevel="h3" />
            </div>
          </Grid>
        </Container>
      </Section>

      <Section tone="cream" labelledBy="directions-heading">
        <Container>
          <Grid min="340px" gap="clamp(2.5rem, 6vw, 5rem)" style={{ alignItems: 'start' }}>
            <div>
              <Eyebrow>Getting here</Eyebrow>
              <H2 id="directions-heading">Directions and parking</H2>
              <Directions />
            </div>
            <MapEmbed />
          </Grid>
        </Container>
      </Section>

      <Section labelledBy="service-area">
        <Container>
          <ServiceArea />
        </Container>
      </Section>
    </PageTransition>
  );
}
