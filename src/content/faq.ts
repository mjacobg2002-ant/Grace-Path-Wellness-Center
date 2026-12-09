/**
 * FAQ content. The /faq page renders these exact strings, and the FAQPage
 * JSON-LD uses the same objects, so the structured data always matches the
 * visible page. Plain text only (no HTML) so both stay identical.
 */
import { site } from './site.ts';
import { AUTHORIZATION_SENTENCE, MEDICARE_SENTENCE, NO_COMMERCIAL_SENTENCE, addressOneLine, medicaidSentence } from './status.ts';

const p = site.program;

export interface FaqItem {
  q: string;
  a: string;
}

export const faqItems: FaqItem[] = [
  {
    q: 'What is an intensive outpatient program (IOP)?',
    a: `An intensive outpatient program is a level of mental health care for adults who need more support than a weekly therapy appointment, but who do not need to stay in a hospital. You live at home and come to the program several days a week. At ${site.name}, that means group therapy, individual therapy, skills groups and psychiatric care, ${p.daysPerWeek} days a week.`,
  },
  {
    q: 'How is IOP different from weekly therapy and from partial hospitalization?',
    a: 'Weekly outpatient therapy is usually one session of about an hour each week. A partial hospitalization program (PHP) is more intensive, often most of the day, five days a week. An IOP sits in between: several hours a day, a few days a week. People often step down to an IOP from a hospital or PHP, or step up to an IOP when weekly therapy is not enough.',
  },
  {
    q: 'How many hours a week is the program?',
    a: `The program meets ${p.daysPerWeek} days a week for ${p.hoursPerDay} a day — at least ${p.minHoursPerWeek} hours of treatment each week. You can join a morning group (${p.cohorts[0].replace('mornings, ', '')}) or an afternoon group (${p.cohorts[1].replace('afternoons, ', '')}); each meets ${p.daysPerWeek} days a week.`,
  },
  {
    q: 'How long does the program last?',
    a: 'Length of stay is different for each person. It depends on your progress and on what is medically necessary, and it is often several weeks. Your plan is reviewed with you regularly, and before you finish we plan your next step together.',
  },
  {
    q: 'Do you accept Medicaid?',
    a: `${medicaidSentence()} ${AUTHORIZATION_SENTENCE}`,
  },
  {
    q: 'What if I have Medicare?',
    a: MEDICARE_SENTENCE,
  },
  {
    q: 'Do you accept private or employer insurance?',
    a: `${NO_COMMERCIAL_SENTENCE} If our program cannot accept your coverage, we can help you look for other options.`,
  },
  {
    q: 'Do I need a referral?',
    a: 'No. You can call us yourself. Doctors, therapists, hospitals and Community Services Boards can also refer you. If you have a Medicaid health plan, the plan must approve the program before you start, and we request that approval for you.',
  },
  {
    q: 'What happens at the first visit?',
    a: `First, a clinician talks with you by phone to see whether the program fits your needs. If it does, you meet with a clinician for an intake assessment about your symptoms, history and goals. After you start the program, our psychiatric provider completes an evaluation within ${p.psychEvalWithinHours} hours of your admission.`,
  },
  {
    q: 'Will I see a psychiatric provider?',
    a: 'Yes. A psychiatric nurse practitioner provides a psychiatric evaluation and ongoing medication management while you are in the program. These visits are often by telehealth. With your consent, we also coordinate with the doctors and therapists you already see.',
  },
  {
    q: 'Can I keep working or going to school?',
    a: `The program takes part of the day, ${p.daysPerWeek} days a week, so some people keep working or going to school, sometimes with changes to their schedule. With a morning group (${p.cohorts[0].replace('mornings, ', '')}) and an afternoon group (${p.cohorts[1].replace('afternoons, ', '')}), there may be a time that fits around work or school. We can talk through your schedule during the screening call.`,
  },
  {
    q: "What if I'm in crisis?",
    a: `Our program is not a crisis or emergency service. If you or someone you know may be in danger, call or text 988 (Suicide & Crisis Lifeline) or call 911. In Prince William County, Community Services Emergency Services is available 24 hours at ${site.crisis.local.number}.`,
  },
  {
    q: 'Do you treat substance use?',
    a: 'Our program focuses on mental health. We can serve people who also have substance use concerns when mental health is the main concern. When substance use is the primary need, we refer to addiction treatment and recovery services.',
  },
  {
    q: 'Where are you located, and is there parking?',
    a: `We are at ${addressOneLine}, in the ${site.address.landmark}. ${site.directions.summary} ${site.directions.parking}`,
  },
];
