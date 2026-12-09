/**
 * Accessible form building blocks: real <label>s, inline validation messages
 * tied to inputs with aria-describedby, and an error summary that receives
 * focus on a failed submit.
 *
 * Privacy rules for every form on this site:
 *  - Nothing a person types is stored in localStorage, sessionStorage or cookies.
 *  - Success messages never repeat back what the person typed.
 *  - Form contents are never sent to analytics.
 */
import { forwardRef, type ReactNode } from 'react';
import { color, font } from '../../theme';

export type Errors = Record<string, string | undefined>;

const labelStyle = { display: 'block', fontFamily: font.sans, fontSize: '0.9rem', fontWeight: 600, color: color.navy, marginBottom: '6px' } as const;
const hintStyle = { fontFamily: font.sans, fontSize: '0.85rem', color: color.muted, margin: '0 0 6px', lineHeight: 1.5 } as const;

function Req({ required }: { required?: boolean }) {
  return required ? <span style={{ fontWeight: 400, color: color.muted }}> (required)</span> : <span style={{ fontWeight: 400, color: color.muted }}> (optional)</span>;
}

export function TextField({
  id,
  label,
  error,
  hint,
  required,
  type = 'text',
  autoComplete,
  maxLength,
  inputMode,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  maxLength?: number;
  inputMode?: 'text' | 'tel' | 'email';
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        {label}
        <Req required={required} />
      </label>
      {hint && (
        <p id={`${id}-hint`} style={hintStyle}>
          {hint}
        </p>
      )}
      <input
        id={id}
        name={id}
        type={type}
        className="field"
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        autoComplete={autoComplete}
        maxLength={maxLength}
        inputMode={inputMode}
      />
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextArea({ id, label, error, hint, maxLength, rows = 4 }: { id: string; label: string; error?: string; hint?: string; maxLength?: number; rows?: number }) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        {label}
        <Req />
      </label>
      {hint && (
        <p id={`${id}-hint`} style={hintStyle}>
          {hint}
        </p>
      )}
      <textarea id={id} name={id} rows={rows} className="field" maxLength={maxLength} aria-invalid={error ? true : undefined} aria-describedby={describedBy} style={{ resize: 'vertical' }} />
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({ id, label, options, error, required }: { id: string; label: string; options: string[]; error?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        {label}
        <Req required={required} />
      </label>
      <select
        id={id}
        name={id}
        className="field"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        defaultValue=""
      >
        <option value="" disabled={required}>
          Choose one
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function RadioGroup({ id, legend, options, error, required }: { id: string; legend: string; options: string[]; error?: string; required?: boolean }) {
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined} style={{ border: 0, padding: 0, margin: 0 }}>
      <legend style={{ ...labelStyle, padding: 0 }}>
        {legend}
        <Req required={required} />
      </legend>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem' }}>
        {options.map((o, i) => (
          <label key={o} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: font.sans, fontSize: '1rem', color: color.navy, minHeight: '44px', cursor: 'pointer' }}>
            <input type="radio" name={id} value={o} id={i === 0 ? id : undefined} required={required} style={{ width: '20px', height: '20px', accentColor: color.navy }} />
            {o}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function Checkbox({ id, children, error, required }: { id: string; children: ReactNode; error?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontFamily: font.sans, fontSize: '0.95rem', color: color.navy, lineHeight: 1.6, cursor: 'pointer' }}>
        <input
          id={id}
          name={id}
          type="checkbox"
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          style={{ width: '20px', height: '20px', marginTop: '3px', flexShrink: 0, accentColor: color.navy }}
        />
        <span>
          {children}
          {required && <span style={{ color: color.muted }}> (required)</span>}
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden field for bots. People never see or fill it; submissions that fill it are dropped. */
export function Honeypot() {
  return (
    <div className="honeypot" aria-hidden="true">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export const ErrorSummary = forwardRef<HTMLDivElement, { errors: Errors; labels: Record<string, string> }>(function ErrorSummary({ errors, labels }, ref) {
  const list = Object.entries(errors).filter(([, v]) => v);
  if (!list.length) return null;
  return (
    <div ref={ref} tabIndex={-1} role="alert" style={{ border: '2px solid #9b2c2c', borderRadius: '8px', padding: '1rem 1.25rem', backgroundColor: '#FFFFFF' }}>
      <p style={{ fontFamily: font.sans, fontWeight: 600, color: '#9b2c2c', margin: '0 0 0.5rem' }}>Please fix the following:</p>
      <ul style={{ margin: 0, paddingLeft: '1.2rem', fontFamily: font.sans, fontSize: '0.95rem' }}>
        {list.map(([k, v]) => (
          <li key={k}>
            <a className="text-link" href={`#${k}`}>
              {labels[k] ?? k}: {v}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
});

export const PHONE_RE = /^[\d\s().+-]{10,20}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
