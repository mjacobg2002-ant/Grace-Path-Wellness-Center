import { site, isTodo } from '../../content/site.ts';
import { faqItems } from '../../content/faq.ts';
import { PageTransition } from '../components/PageTransition';
import { ButtonLink, Container, PageHero, Section } from '../components/ui';
import { CrisisResources } from '../components/Crisis';
import { color, font } from '../theme';

export function FAQPage() {
  const reviewer = site.contentReviewer;
  return (
    <PageTransition>
      <PageHero
        eyebrow="Common questions"
        title="Mental health IOP: frequently asked questions"
        intro="Plain answers about our adult intensive outpatient program, coverage, and what to expect."
      />
      <Section>
        <Container narrow>
          {/* Shown only once a licensed reviewer is set in site.ts. */}
          {!isTodo(reviewer.name) && (
            <p style={{ fontFamily: font.sans, fontSize: '0.9rem', color: color.muted, margin: '0 0 2rem' }}>
              Reviewed by {reviewer.name}
              {!isTodo(reviewer.credential) && `, ${reviewer.credential}`}.
            </p>
          )}
          <div className="prose" style={{ maxWidth: 'none' }}>
            {faqItems.map((item, i) => (
              <section key={item.q} aria-labelledby={`faq-${i}`} style={{ borderTop: i ? `1px solid ${color.sand}` : 'none', paddingTop: i ? '0.5rem' : 0 }}>
                <h2 id={`faq-${i}`} style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.8rem)', marginTop: i ? '1.75rem' : 0 }}>
                  {item.q}
                </h2>
                <p>{item.a}</p>
              </section>
            ))}
          </div>
          <div style={{ marginTop: '3rem' }}>
            <CrisisResources headingLevel="h2" heading="If you need help right now" />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2.5rem' }}>
            <ButtonLink to="/admissions">How to get started</ButtonLink>
            <ButtonLink to="/contact" variant="outline">
              Contact us
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}
