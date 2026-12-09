import { site } from '../../content/site.ts';
import { portalReady } from '../../content/status.ts';
import { PageTransition } from '../components/PageTransition';
import { ButtonLink, Container, H2, P, PageHero, Section } from '../components/ui';
import { ContactDetails } from '../components/ContactInfo';
import { color } from '../theme';

/**
 * While site.showPatientPortal is false (no real portal URL yet) this page
 * only explains that portal access is given at intake. It is noindex and
 * excluded from navigation, the sitemap and analytics.
 */
export function PatientPortalPage() {
  const ready = portalReady();
  return (
    <PageTransition>
      <PageHero eyebrow="Clients" title="Client portal" intro="Portal access is provided at intake." />
      <Section>
        <Container narrow>
          {ready ? (
            <>
              <P>Current clients can sign in to the portal with the login details given at intake.</P>
              <ButtonLink href={site.portalUrl}>Go to the client portal</ButtonLink>
            </>
          ) : (
            <P>
              If you are a current client and have questions about your care, please call us. If you are interested in the program, our admissions page explains
              how to get started.
            </P>
          )}
          <div style={{ marginTop: '2rem', backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '10px', padding: '2rem' }}>
            <H2 style={{ fontSize: "1.6rem" }}>Contact us</H2>
            <ContactDetails />
          </div>
          <div style={{ marginTop: '2rem' }}>
            <ButtonLink to="/admissions" variant="outline">
              Admissions
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}
