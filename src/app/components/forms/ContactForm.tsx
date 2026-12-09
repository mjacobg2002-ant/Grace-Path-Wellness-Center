/**
 * Contact form. Collects only: name, phone, email, preferred contact method,
 * best time, optional short message, and consent to be contacted.
 *
 * Submits JSON to site.contactFormEndpoint. Even a name and phone number sent
 * to a mental health clinic shows that someone is seeking care, so the
 * endpoint should be a form backend that will sign a Business Associate
 * Agreement. Server side, the endpoint should drop submissions where the
 * honeypot field ("website") is filled and rate-limit by IP.
 */
import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle } from 'lucide-react';
import { site, isTodo } from '../../../content/site.ts';
import { color, font } from '../../theme';
import { PhoneLink } from '../ContactInfo';
import { Checkbox, EMAIL_RE, ErrorSummary, Honeypot, PHONE_RE, RadioGroup, SelectField, TextArea, TextField, type Errors } from './fields';

const LABELS: Record<string, string> = {
  name: 'Your name',
  phone: 'Phone',
  email: 'Email',
  preferred: 'Preferred way to reach you',
  bestTime: 'Best time to reach you',
  message: 'Short message',
  consent: 'Permission to contact you',
};
const MESSAGE_MAX = 500;

function validate(fd: FormData): Errors {
  const v = (k: string) => String(fd.get(k) ?? '').trim();
  const e: Errors = {};
  if (!v('name')) e.name = 'Enter your name.';
  const phone = v('phone');
  const email = v('email');
  const preferred = v('preferred');
  if (phone && !PHONE_RE.test(phone)) e.phone = 'Enter a 10-digit phone number, including the area code.';
  if (email && !EMAIL_RE.test(email)) e.email = 'Enter an email address like name@example.com.';
  if (!phone && !email) e.phone = 'Enter a phone number or an email address so we can reach you.';
  if (!preferred) e.preferred = 'Choose how you would like us to reach you.';
  if ((preferred === 'Phone call' || preferred === 'Text message') && !phone) e.phone = 'Enter a phone number, since you chose phone or text.';
  if (preferred === 'Email' && !email) e.email = 'Enter an email address, since you chose email.';
  if (v('message').length > MESSAGE_MAX) e.message = `Keep the message under ${MESSAGE_MAX} characters.`;
  if (!fd.get('consent')) e.consent = 'Check the box so we are allowed to contact you.';
  return e;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'unavailable'>('idle');
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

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
      // Honeypot filled: almost certainly a bot. Pretend success, send nothing.
      form.reset();
      setStatus('sent');
      return;
    }
    if (isTodo(site.contactFormEndpoint)) {
      setStatus('unavailable');
      return;
    }
    setStatus('sending');
    try {
      const body = Object.fromEntries(['name', 'phone', 'email', 'preferred', 'bestTime', 'message', 'consent'].map((k) => [k, String(fd.get(k) ?? '')]));
      const res = await fetch(site.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" style={{ backgroundColor: '#FFFFFF', border: `1px solid ${color.sand}`, borderRadius: '8px', padding: '2.5rem', textAlign: 'center' }}>
        <CheckCircle size={32} strokeWidth={1.5} aria-hidden="true" style={{ color: color.sageText, marginBottom: '1rem' }} />
        <h3 style={{ fontFamily: font.serif, fontSize: '1.6rem', fontWeight: 500, color: color.navy, margin: '0 0 0.75rem' }}>Thank you. Your message was sent.</h3>
        <p style={{ fontFamily: font.sans, fontSize: '1rem', color: color.body, lineHeight: 1.7, margin: 0 }}>
          A clinician will contact you, usually within {site.callbackTime}. If you need help right now, call or text <a className="text-link" href="tel:988">988</a>, or call{' '}
          <a className="text-link" href="tel:911">911</a>.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby="contact-form-note" style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem', position: 'relative' }}>
      <p id="contact-form-note" style={{ fontFamily: font.sans, fontSize: '0.95rem', color: color.navy, backgroundColor: color.cream, borderRadius: '6px', padding: '0.9rem 1rem', margin: 0, lineHeight: 1.6 }}>
        Please don't include medical details here. A clinician will talk with you privately.
      </p>
      <ErrorSummary ref={summaryRef} errors={errors} labels={LABELS} />
      <TextField id="name" label={LABELS.name} required autoComplete="name" error={errors.name} maxLength={100} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '1.4rem' }}>
        <TextField id="phone" label={LABELS.phone} type="tel" inputMode="tel" autoComplete="tel" error={errors.phone} maxLength={20} hint="Phone or email is required." />
        <TextField id="email" label={LABELS.email} type="email" inputMode="email" autoComplete="email" error={errors.email} maxLength={120} hint="We do not send medical details by email." />
      </div>
      <RadioGroup id="preferred" legend={LABELS.preferred} options={['Phone call', 'Text message', 'Email']} required error={errors.preferred} />
      <SelectField id="bestTime" label={LABELS.bestTime} options={['Morning', 'Afternoon', 'Evening', 'Any time']} error={errors.bestTime} />
      <TextArea id="message" label={LABELS.message} maxLength={MESSAGE_MAX} hint={`Up to ${MESSAGE_MAX} characters. No medical details, please.`} error={errors.message} rows={3} />
      <Checkbox id="consent" required error={errors.consent}>
        I agree that {site.shortName} may contact me by phone, text, or email.
      </Checkbox>
      <Honeypot />
      {status === 'unavailable' && (
        <p role="alert" style={{ fontFamily: font.sans, color: '#9b2c2c', margin: 0 }}>
          Online messages are not available yet. Please call us at <PhoneLink phone={site.phone} />.
        </p>
      )}
      {status === 'failed' && (
        <p role="alert" style={{ fontFamily: font.sans, color: '#9b2c2c', margin: 0 }}>
          Your message could not be sent. Please try again, or call us at <PhoneLink phone={site.phone} />.
        </p>
      )}
      <div>
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'} style={{ minWidth: '200px' }}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
      <p style={{ fontFamily: font.sans, fontSize: '0.85rem', color: color.muted, margin: 0, lineHeight: 1.6 }}>
        This form is not for emergencies. If you are in crisis, call or text <a className="text-link" href="tel:988">988</a>, or call{' '}
        <a className="text-link" href="tel:911">911</a>. See our <a className="text-link" href="/website-privacy">website privacy policy</a>.
      </p>
    </form>
  );
}
