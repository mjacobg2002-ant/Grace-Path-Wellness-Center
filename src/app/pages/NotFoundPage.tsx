import { Link } from 'react-router';
import { Container, P, PageHero, Section, H2 } from '../components/ui';
import { CrisisResources } from '../components/Crisis';
import { font } from '../theme';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Intensive Outpatient Program', href: '/iop' },
  { label: 'Admissions & Coverage', href: '/admissions' },
  { label: 'Refer a Client', href: '/referral' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact & Directions', href: '/contact' },
];

export function NotFoundContent() {
  return (
    <>
      <PageHero eyebrow="Error 404" title="Page not found" intro="We could not find that page. It may have moved, or the link may be out of date." />
      <Section>
        <Container narrow>
          <H2 style={{ fontSize: "1.6rem" }}>Try one of these pages</H2>
          <ul style={{ fontFamily: font.sans, fontSize: '1.05rem', lineHeight: 2, paddingLeft: '1.2rem', margin: '0 0 2.5rem' }}>
            {links.map((l) => (
              <li key={l.href}>
                <Link className="text-link" to={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <P small>If you need help right away, please don't wait:</P>
          <CrisisResources headingLevel="h2" heading="Crisis help, 24 hours" />
        </Container>
      </Section>
    </>
  );
}
