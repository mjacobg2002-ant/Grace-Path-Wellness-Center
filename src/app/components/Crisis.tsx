import { PhoneCall } from 'lucide-react';
import { site } from '../../content/site.ts';
import { telHref } from '../../content/status.ts';
import { color, font } from '../theme';

/** Slim, calm banner at the top of every page. */
export function CrisisBanner() {
  return (
    <div
      role="note"
      aria-label="Crisis help"
      className="on-dark"
      style={{
        backgroundColor: color.navy,
        color: color.ivory,
        fontFamily: font.sans,
        fontSize: '0.85rem',
        lineHeight: 1.5,
        padding: '8px 1rem',
        textAlign: 'center',
      }}
    >
      In crisis? Call or text{' '}
      <a className="text-link" href="tel:988">
        988
      </a>
      , or call{' '}
      <a className="text-link" href="tel:911">
        911
      </a>
      .
    </div>
  );
}

/** Full list of crisis resources (footer, Contact, Admissions, IOP "not for" callout). */
export function CrisisResources({ dark, heading = 'If you are in crisis', headingLevel = 'h2' }: { dark?: boolean; heading?: string; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  const text = dark ? color.footerText : color.body;
  const strong = dark ? color.ivory : color.navy;
  return (
    <div
      style={{
        border: `1px solid ${dark ? 'rgba(216,207,196,0.3)' : color.sand}`,
        borderLeft: `4px solid ${dark ? color.sageOnDark : color.navy}`,
        borderRadius: '8px',
        padding: '1.5rem',
        backgroundColor: dark ? 'transparent' : '#FFFFFF',
      }}
    >
      <H
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontFamily: font.sans,
          fontSize: '1rem',
          fontWeight: 600,
          color: strong,
          margin: '0 0 0.75rem',
        }}
      >
        <PhoneCall size={18} strokeWidth={1.75} aria-hidden="true" />
        {heading}
      </H>
      <p style={{ fontFamily: font.sans, fontSize: '0.95rem', color: text, lineHeight: 1.7, margin: '0 0 0.75rem' }}>
        Our program is not a crisis or emergency service. If you or someone you know may be in danger, get help now:
      </p>
      <ul style={{ fontFamily: font.sans, fontSize: '0.95rem', color: text, lineHeight: 1.7, margin: 0, paddingLeft: '1.2rem' }}>
        <li>
          <strong style={{ color: strong }}>{site.crisis.lifeline.label}:</strong> call or text{' '}
          <a className={dark ? 'text-link on-dark' : 'text-link'} href="tel:988">
            988
          </a>
        </li>
        <li>
          <strong style={{ color: strong }}>Emergency:</strong> call{' '}
          <a className={dark ? 'text-link on-dark' : 'text-link'} href="tel:911">
            911
          </a>
        </li>
        <li>
          <strong style={{ color: strong }}>{site.crisis.local.label}:</strong>{' '}
          <a className={dark ? 'text-link on-dark' : 'text-link'} href={telHref(site.crisis.local.number)}>
            {site.crisis.local.number}
          </a>
        </li>
      </ul>
    </div>
  );
}
