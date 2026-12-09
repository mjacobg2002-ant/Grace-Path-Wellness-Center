// One-off generator for the thin route modules in src/app/routes.
// Kept for reference; edit the generated files directly afterwards.
import { writeFileSync, mkdirSync } from 'node:fs';

const defs = [
  ['home', '/', 'HomePage', 'medicalClinic', 'hero-lounge'],
  ['iop', '/iop', 'IOPPage', 'iopPage', 'group-room'],
  ['admissions', '/admissions', 'AdmissionsPage'],
  ['referral', '/referral', 'ReferralPage'],
  ['about', '/about', 'AboutPage', null, 'quiet-window'],
  ['contact', '/contact', 'ContactPage', 'medicalClinic'],
  ['portal', '/portal', 'PatientPortalPage'],
  ['style-guide', '/style-guide', 'StyleGuidePage'],
];

mkdirSync('src/app/routes', { recursive: true });
for (const [file, path, comp, schema, preload] of defs) {
  const lines = [`import { pageMeta } from '../lib/meta';`];
  if (schema) lines.push(`import { ${schema} } from '../lib/jsonld';`);
  if (preload) lines.push(`import { heroPreload } from '../components/Picture';`);
  lines.push(`import { ${comp} } from '../pages/${comp}';`, '');
  lines.push(`export const meta = () => pageMeta('${path}'${schema ? `, [${schema}()]` : ''});`);
  if (preload) lines.push(`export const links = () => [heroPreload('${preload}')];`);
  lines.push('', 'export default function Page() {', `  return <${comp} />;`, '}', '');
  writeFileSync(`src/app/routes/${file}.tsx`, lines.join('\n'));
}
console.log('route modules written');
