/**
 * Online referral form — collects protected health information (PHI):
 * client name, date of birth, phone and primary concern.
 *
 * ⚠️  It is ONLY rendered when site.referralFormEndpoint is set to a
 *     HIPAA-compliant endpoint whose vendor has signed a Business Associate
 *     Agreement (BAA) with Grace Path. Never point it at a plain email
 *     service or a form backend that will not sign a BAA. Until then the
 *     Referral page shows a phone / secure fax panel instead (see ReferralPage).
 *
 * The endpoint must also drop submissions with the honeypot field filled and
 * rate-limit by IP. Nothing typed here is stored in the browser, and the
 * success message does not repeat any of it.
 */
import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle } from 'lucide-react';
import { site } from '../../../content/site.ts';
import { color, font } from '../../theme';
import { PhoneLink } from '../ContactInfo';
import { Checkbox, EMAIL_RE, ErrorSummary, Honeypot, PHONE_RE, SelectField, TextArea, TextField, type Errors } from './fields';

export const PRIMARY_CONCERNS = [
  'Depressive disorders',
  'Anxiety disorders',
  'Bipolar and related disorders',
  'Trauma- and stressor-related disorders',
  'Schizophrenia spectrum (stable)',
  'Other mental health concern',
  'Co-occurring substance use (secondary)',
];

const REFERRER_TYPES = [
  'Hospital or psychiatric unit',
  'Partial hospitalization program',
  'Community Services Board',
  'Therapist or counselor',
  'Psychiatric prescriber',
  'Primary care',
  'Other',
];

const LABELS: Record<string, string> = {
  referrerName: 'Your name',
  organization: 'Organization',
  referrerType: 'Type of referral source',
  referrerPhone: 'Your phone',
  referrerEmail: 'Your email',
  clientFirstName: 'Client first name',
  clientLastName: 'Client last name',
  clientDob: 'Client date of birth',
  clientPhone: 'Client phone',
  concern: 'Primary concern',
  notes: 'Brief note',
  clientConsent: 'Client agreement',
};

function validate(fd: FormData): Errors {
  const v = (k: string) => String(fd.get(k) ?? '').trim();
  const e: Errors = {};
  for (const k of ['referrerName', 'referrerPhone', 'clientFirstName', 'clientLastName', 'clientDob', 'concern']) {
    if (!v(k)) e[k] = `Enter ${LABELS[k].toLowerCase()}.`;
  }
  if (v('referrerPhone') && !PHONE_RE.test(v('referrerPhone'))) e.referrerPhone = 'Enter a 10-digit phone number.';
  if (v('clientPhone') && !PHONE_RE.test(v('clientPhone'))) e.clientPhone = 'Enter a 10-digit phone number.';
  if (v('referrerEmail') && !EMAIL_RE.test(v('referrerEmail'))) e.referrerEmail = 'Enter a valid email address.';
  if (v('notes').length > 600) e.notes = 'Keep the note under 600 characters.';
  if (!fd.get('clientConsent')) e.clientConsent = 'Confirm the client agrees to this referral.';
  return e;
}

export function ReferralForm({ endpoint }: { endpoint: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const summaryRef = useRef<HTMLDivElement>(null);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const errs = validate(fd);
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (fd.get('website')) {
      form.reset();
      setStatus('sent');
      return;
    }
    setStatus('sending');
    try {
      const body = Object.fromEntries(Object.keys(LABELS).map((k) => [k, String(fd.get(k) ?? '')]));
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" style={{ backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '8px', padding: '2.5rem', textAlign: 'center' }}>
        <CheckCircle size={32} strokeWidth={1.5} aria-hidden="true" style={{ color: color.sageText, marginBottom: '1rem' }} />
        <h3 style={{ fontFamily: font.serif, fontSize: '1.6rem', fontWeight: 500, color: color.navy, margin: '0 0 0.75rem' }}>Referral sent</h3>
        <p style={{ fontFamily: font.sans, color: color.body, lineHeight: 1.7, margin: 0 }}>We aim to contact you within {site.callbackTime}.</p>
      </div>
    );
  }

  const two = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '1.4rem' } as const;
  const legend = { fontFamily: font.serif, fontSize: '1.35rem', fontWeight: 500, color: color.navy, marginBottom: '1rem', padding: 0 } as const;
  return (
    <form noValidate onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
      <ErrorSummary ref={summaryRef} errors={errors} labels={LABELS} />
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
        <legend style={legend}>About you</legend>
        <div style={two}>
          <TextField id="referrerName" label={LABELS.referrerName} required autoComplete="name" error={errors.referrerName} />
          <TextField id="organization" label={LABELS.organization} autoComplete="organization" error={errors.organization} />
        </div>
        <SelectField id="referrerType" label={LABELS.referrerType} options={REFERRER_TYPES} error={errors.referrerType} />
        <div style={two}>
          <TextField id="referrerPhone" label={LABELS.referrerPhone} type="tel" required autoComplete="tel" error={errors.referrerPhone} />
          <TextField id="referrerEmail" label={LABELS.referrerEmail} type="email" autoComplete="email" error={errors.referrerEmail} />
        </div>
      </fieldset>
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
        <legend style={legend}>About the client</legend>
        <div style={two}>
          <TextField id="clientFirstName" label={LABELS.clientFirstName} required error={errors.clientFirstName} autoComplete="off" />
          <TextField id="clientLastName" label={LABELS.clientLastName} required error={errors.clientLastName} autoComplete="off" />
        </div>
        <div style={two}>
          <TextField id="clientDob" label={LABELS.clientDob} type="date" required error={errors.clientDob} autoComplete="off" />
          <TextField id="clientPhone" label={LABELS.clientPhone} type="tel" error={errors.clientPhone} autoComplete="off" />
        </div>
        <SelectField id="concern" label={LABELS.concern} options={PRIMARY_CONCERNS} required error={errors.concern} />
        <TextArea id="notes" label={LABELS.notes} maxLength={600} hint="Reason for referral and any scheduling needs. Please send records separately." error={errors.notes} rows={3} />
        <Checkbox id="clientConsent" required error={errors.clientConsent}>
          The client knows about and agrees to this referral.
        </Checkbox>
      </fieldset>
      <Honeypot />
      {status === 'failed' && (
        <p role="alert" style={{ fontFamily: font.sans, color: '#9b2c2c', margin: 0 }}>
          The referral could not be sent. Please call <PhoneLink phone={site.referralPhone} />.
        </p>
      )}
      <div>
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send referral'}
        </button>
      </div>
    </form>
  );
}
