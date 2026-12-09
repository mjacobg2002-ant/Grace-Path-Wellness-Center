/**
 * Program content shared by Home, IOP, FAQ and llms.txt. Wording follows the
 * owner-approved facts in the launch brief (section 2). Plain language,
 * person-first, no promises of outcomes.
 */
import { site } from './site.ts';

const p = site.program;

export const iopServices: string[] = [
  'Group therapy',
  'Individual therapy',
  'Skills groups informed by CBT and DBT: coping skills, managing emotions, and getting through hard moments',
  'Psychiatric evaluation and ongoing medication management',
  'Care coordination with your current doctors and therapists',
  'A personal crisis plan',
  'Family involvement, with your consent',
  'Discharge and aftercare planning for your next step',
];

export const whoItIsFor: string[] = [
  `Adults ${p.ageMinimum} and older`,
  'People whose mental health symptoms — for example depression, anxiety, bipolar disorder, trauma-related symptoms, or a psychotic disorder that is stable — are getting in the way of work, home or daily life',
  'People who need more than weekly therapy but do not need 24-hour care',
  'People stepping down after a psychiatric hospital stay or a partial hospitalization program',
  'People for whom weekly outpatient therapy is not enough right now',
];

export const whoItIsNotFor: string[] = [
  'Anyone in immediate danger of harming themselves or someone else — please use the crisis resources below',
  'People who need medical withdrawal management, inpatient care, or residential care',
  'People whose main concern is substance use — we can help connect you with addiction treatment and recovery services',
  `Anyone under ${p.ageMinimum}`,
];

export const programDetails: { label: string; value: string }[] = [
  { label: 'Frequency', value: `${p.daysPerWeek} days per week` },
  { label: 'Session length', value: `${p.hoursPerDay[0].toUpperCase()}${p.hoursPerDay.slice(1)}` },
  { label: 'Days and times', value: p.schedule },
  { label: 'Format', value: 'Group and individual therapy, skills groups, psychiatric care' },
  { label: 'Length', value: 'Individualized, based on your progress and medical necessity' },
  { label: 'Setting', value: `In person at our ${site.address.city} clinic (psychiatric visits may be by telehealth)` },
  { label: 'Ages', value: `Adults ${p.ageMinimum} and older` },
];
