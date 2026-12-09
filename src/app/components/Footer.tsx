import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { site } from '../../content/site.ts';
import { addressLine1, addressLine2, licenseFooterLine, portalReady } from '../../content/status.ts';
import { color, font } from '../theme';
import { CrisisResources } from './Crisis';
import { EmailLink, PhoneLink } from './ContactInfo';
import { Fact } from './ui';

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 style={{ fontFamily: font.sans, fontSize: '0.75rem', fontWeight: 600, color: color.sageOnDark, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 1.25rem' }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

function LinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {links.map((l) => (
        <li key={l.href}>
          <Link to={l.href} className="footer-link" style={{ fontFamily: font.sans, fontSize: '0.9rem' }}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const programLinks = [
    { label: 'Intensive Outpatient Program', href: '/iop' },
    ...(site.showOutpatientPage ? [{ label: 'Outpatient Services', href: '/outpatient' }] : []),
    { label: 'Admissions & Coverage', href: '/admissions' },
    { label: 'Refer a Client', href: '/referral' },
    { label: 'FAQ', href: '/faq' },
  ];
  const infoLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Contact & Directions', href: '/contact' },
    ...(portalReady() ? [{ label: 'Client Portal', href: '/portal' }] : []),
    { label: 'Notice of Privacy Practices', href: '/privacy-notice' },
    { label: 'Your Rights as a Client', href: '/rights' },
    { label: 'Nondiscrimination & Language Help', href: '/nondiscrimination' },
    { label: 'Accessibility', href: '/accessibility' },
    { label: 'Website Privacy Policy', href: '/website-privacy' },
  ];
  const small = { fontFamily: font.sans, fontSize: '0.85rem', color: color.footerMuted, lineHeight: 1.6, margin: 0 } as const;

  return (
    <footer className="on-dark" style={{ backgroundColor: color.charcoal, color: color.footerText }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(3.5rem, 6vw, 5rem) clamp(1.25rem, 4vw, 2rem) 2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: '3rem' }}>
          <div>
            <p style={{ fontFamily: font.serif, fontSize: '1.4rem', fontWeight: 500, color: color.ivory, margin: '0 0 6px' }}>{site.name}</p>
            <p style={{ fontFamily: font.sans, fontSize: '0.75rem', fontWeight: 600, color: color.sageOnDark, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 1.25rem' }}>
              Adult Mental Health IOP
            </p>
            <address style={{ fontStyle: 'normal', fontFamily: font.sans, fontSize: '0.9rem', lineHeight: 1.7, color: color.footerText }}>
              {addressLine1}
              <br />
              {addressLine2}
              <br />
              Phone: <PhoneLink phone={site.phone} className="footer-link" />
              <br />
              Email: <EmailLink email={site.email} className="footer-link" />
            </address>
            <p style={{ ...small, marginTop: '1rem' }}>
              Hours:{' '}
              {site.hours.map((h) => (
                <Fact key={h} value={h} />
              ))}
            </p>
          </div>
          <Column title="Program">
            <LinkList links={programLinks} />
          </Column>
          <Column title="Information">
            <LinkList links={infoLinks} />
          </Column>
          <div>
            <CrisisResources dark headingLevel="h2" heading="Crisis help, 24 hours" />
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem clamp(1.25rem, 4vw, 2rem)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <p style={small}>{licenseFooterLine()}</p>
          <p style={small}>
            We protect your health information as required by HIPAA. Read our{' '}
            <Link to="/privacy-notice" className="footer-link">
              Notice of Privacy Practices
            </Link>
            .
          </p>
          <p style={small}>
            {site.shortName} complies with applicable federal civil rights laws and does not discriminate. Free language help and free aids are available.{' '}
            <Link to="/nondiscrimination" className="footer-link">
              Nondiscrimination notice and language help
            </Link>
            . <span lang="es">Ayuda gratuita con el idioma disponible.</span>
          </p>
          <p style={small}>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
