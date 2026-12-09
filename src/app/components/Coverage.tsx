/**
 * The one place that describes payment and coverage. Text only — no
 * third-party insurer logos. Wording follows site.medicaidStatus and
 * site.acceptsMedicareForIop automatically.
 */
import { site } from '../../content/site.ts';
import { AUTHORIZATION_SENTENCE, MEDICARE_SENTENCE, NO_COMMERCIAL_SENTENCE, medicaidSentence } from '../../content/status.ts';
import { color, font } from '../theme';

export function Coverage({ dark, headingLevel = 'h3' }: { dark?: boolean; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  const head = { fontFamily: font.serif, fontSize: '1.4rem', fontWeight: 500, color: dark ? color.ivory : color.navy, margin: '0 0 0.5rem', lineHeight: 1.3 } as const;
  const p = { fontFamily: font.sans, fontSize: '1rem', color: dark ? color.ivoryOnDarkSoft : color.body, lineHeight: 1.75, margin: '0 0 1.5rem', maxWidth: '68ch' } as const;
  return (
    <div>
      <H style={head}>Virginia Medicaid (Cardinal Care)</H>
      <p style={p}>
        {medicaidSentence()} {AUTHORIZATION_SENTENCE}
      </p>
      <H style={head}>Medicare</H>
      <p style={p}>{site.acceptsMedicareForIop ? 'We accept Medicare for our intensive outpatient program. Call us to confirm your plan.' : MEDICARE_SENTENCE}</p>
      <H style={head}>Other insurance</H>
      <p style={{ ...p, marginBottom: 0 }}>{NO_COMMERCIAL_SENTENCE} If our program cannot accept your coverage, we can help you look for other options.</p>
    </div>
  );
}
