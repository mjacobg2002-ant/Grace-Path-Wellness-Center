import { Clock, Mail, MapPin, Phone, Printer } from 'lucide-react';
import type { ReactNode } from 'react';
import { site } from '../../content/site.ts';
import { addressLine1, addressLine2, mailHref, mapsDirectionsUrl, mapsEmbedUrl, serviceAreaSentence, telHref } from '../../content/status.ts';
import { color, font } from '../theme';
import { Fact } from './ui';

/** A phone number as a tel: link when known, otherwise the visible TODO marker. */
export function PhoneLink({ phone, className = 'text-link' }: { phone: string; className?: string }) {
  const href = telHref(phone);
  return href ? (
    <a className={className} href={href}>
      {phone}
    </a>
  ) : (
    <Fact value={phone} />
  );
}

export function EmailLink({ email, className = 'text-link' }: { email: string; className?: string }) {
  const href = mailHref(email);
  return href ? (
    <a className={className} href={href}>
      {email}
    </a>
  ) : (
    <Fact value={email} />
  );
}

/** One <dt>/<dd> pair. The icon sits inside the <dt> (absolutely placed) so the
 *  <dl> only contains <div><dt/><dd/></div> groups, as HTML requires. */
export function DetailRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div style={{ position: 'relative', paddingLeft: '32px' }}>
      <dt style={{ fontFamily: font.sans, fontSize: '0.75rem', fontWeight: 600, color: color.sageText, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
        <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: '3px', color: color.sageText, lineHeight: 0 }}>
          {icon}
        </span>
        {label}
      </dt>
      <dd style={{ fontFamily: font.sans, fontSize: '1rem', color: color.navy, lineHeight: 1.6, margin: 0 }}>{children}</dd>
    </div>
  );
}
const Row = DetailRow;

/** Name, address and phone (NAP). Must match the Google Business Profile exactly — see site.ts. */
export function ContactDetails({ showFax }: { showFax?: boolean }) {
  return (
    <dl style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', margin: 0 }}>
      <Row icon={<Phone size={18} strokeWidth={1.5} />} label="Phone">
        <PhoneLink phone={site.phone} />
      </Row>
      <Row icon={<MapPin size={18} strokeWidth={1.5} />} label="Address">
        <address style={{ fontStyle: 'normal' }}>
          {site.name}
          <br />
          {addressLine1}
          <br />
          {addressLine2}
        </address>
        <a className="text-link" href={mapsDirectionsUrl} rel="noopener" target="_blank" style={{ fontSize: '0.9rem' }}>
          Get directions in Google Maps<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Row>
      <Row icon={<Clock size={18} strokeWidth={1.5} />} label="Office hours">
        {site.hours.map((h) => (
          <div key={h}>
            <Fact value={h} />
          </div>
        ))}
      </Row>
      <Row icon={<Mail size={18} strokeWidth={1.5} />} label="Email">
        <EmailLink email={site.email} />
        <div style={{ fontSize: '0.85rem', color: color.muted, marginTop: '4px' }}>Email is not secure. Please do not send medical details by email.</div>
      </Row>
      {showFax && (
        <Row icon={<Printer size={18} strokeWidth={1.5} />} label="Secure fax">
          <Fact value={site.fax} />
        </Row>
      )}
    </dl>
  );
}

export function MapEmbed() {
  return (
    <div>
      <iframe
        title={`Map showing ${site.name} at ${addressLine1}, ${addressLine2}`}
        src={mapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{ width: '100%', height: '360px', border: 0, borderRadius: '8px', display: 'block', backgroundColor: color.cream }}
      />
      <p style={{ fontFamily: font.sans, fontSize: '0.85rem', color: color.muted, margin: '0.5rem 0 0' }}>
        The map is provided by Google.{' '}
        <a className="text-link" href={mapsDirectionsUrl} rel="noopener" target="_blank">
          Open directions in Google Maps<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </div>
  );
}

export function Directions() {
  return (
    <div style={{ fontFamily: font.sans, fontSize: '1rem', color: color.body, lineHeight: 1.75 }}>
      <p style={{ margin: '0 0 0.75rem' }}>
        {site.directions.summary} The clinic is in the {site.address.landmark}.
      </p>
      <p style={{ margin: '0 0 0.75rem' }}>{site.directions.parking}</p>
      <p style={{ margin: 0 }}>{site.directions.transit}</p>
    </div>
  );
}

/** "Serving Northern Virginia" — names the service-area communities from config. No per-city doorway pages. */
export function ServiceArea({ headingId = 'service-area' }: { headingId?: string }) {
  const all = [...site.serviceArea.primary, ...site.serviceArea.secondary];
  return (
    <div>
      <h2 id={headingId} style={{ fontFamily: font.serif, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 400, color: color.navy, lineHeight: 1.2, margin: '0 0 1rem' }}>
        Serving {site.serviceArea.region}
      </h2>
      <p style={{ fontFamily: font.sans, fontSize: '1rem', color: color.body, lineHeight: 1.75, margin: '0 0 1.25rem', maxWidth: '68ch' }}>
        Our one clinic is in {site.address.city}. {serviceAreaSentence()}
      </p>
      <ul aria-label="Communities we serve" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
        {all.map((c) => (
          <li key={c} style={{ fontFamily: font.sans, fontSize: '0.9rem', color: color.navy, border: `1px solid ${color.sand}`, borderRadius: '999px', padding: '6px 14px', backgroundColor: '#FFFFFF' }}>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
