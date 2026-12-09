/**
 * ════════════════════════════════════════════════════════════════════════
 *  NOTICE OF NONDISCRIMINATION + LANGUAGE ASSISTANCE (ACA Section 1557,
 *  45 CFR Part 92). OWNER AND ATTORNEY MUST REVIEW BEFORE LAUNCH.
 * ════════════════════════════════════════════════════════════════════════
 *  - Confirm the protected-basis wording against the Section 1557 rule as it
 *    stands at launch (parts of the 2024 rule have been challenged in court).
 *  - Fill the civil rights coordinator in src/content/site.ts.
 *  - TAGLINES: the rule requires taglines in at least the 15 most common
 *    non-English languages in Virginia. The 14 below follow the widely used
 *    HHS sample taglines. Verify the current Virginia top-15 list (HHS/OCR
 *    publishes it), add the missing language(s), and have each tagline
 *    checked by a qualified translator.
 */
import { site } from '../../content/site.ts';
import { addressOneLine } from '../../content/status.ts';
import { pageMeta } from '../lib/meta';
import { LegalPage } from '../components/LegalPage';
import { Fact } from '../components/ui';
import { EmailLink, PhoneLink } from '../components/ContactInfo';

export const meta = () => pageMeta('/nondiscrimination');

const taglines = (phone: string): { lang: string; name: string; text: string; rtl?: boolean }[] => [
  { lang: 'es', name: 'Español (Spanish)', text: `ATENCIÓN: Si habla español, tiene a su disposición servicios gratuitos de asistencia lingüística. Llame al ${phone}.` },
  { lang: 'ko', name: '한국어 (Korean)', text: `주의: 한국어를 사용하시는 경우, 언어 지원 서비스를 무료로 이용하실 수 있습니다. ${phone} 번으로 전화해 주십시오.` },
  { lang: 'vi', name: 'Tiếng Việt (Vietnamese)', text: `CHÚ Ý: Nếu bạn nói Tiếng Việt, có các dịch vụ hỗ trợ ngôn ngữ miễn phí dành cho bạn. Gọi số ${phone}.` },
  { lang: 'zh-Hant', name: '繁體中文 (Chinese)', text: `注意：如果您使用繁體中文，您可以免費獲得語言援助服務。請致電 ${phone}。` },
  { lang: 'ar', name: 'العربية (Arabic)', text: `ملحوظة: إذا كنت تتحدث العربية، فإن خدمات المساعدة اللغوية تتوافر لك بالمجان. اتصل برقم ${phone}.`, rtl: true },
  { lang: 'tl', name: 'Tagalog', text: `PAUNAWA: Kung nagsasalita ka ng Tagalog, maaari kang gumamit ng mga serbisyo ng tulong sa wika nang walang bayad. Tumawag sa ${phone}.` },
  { lang: 'fa', name: 'فارسی (Persian)', text: `توجه: اگر به زبان فارسی گفتگو می کنید، تسهیلات زبانی بصورت رایگان برای شما فراهم می باشد. با ${phone} تماس بگیرید.`, rtl: true },
  { lang: 'am', name: 'አማርኛ (Amharic)', text: `ማስታወሻ: የሚናገሩት ቋንቋ ኣማርኛ ከሆነ የትርጉም እርዳታ ድርጅቶች፣ በነጻ ሊያግዝዎት ተዘጋጀተዋል፡ ወደ ${phone} ይደውሉ።` },
  { lang: 'ur', name: 'اردو (Urdu)', text: `خبردار: اگر آپ اردو بولتے ہیں، تو آپ کو زبان کی مدد کی خدمات مفت میں دستیاب ہیں ۔ کال کریں ${phone}۔`, rtl: true },
  { lang: 'fr', name: 'Français (French)', text: `ATTENTION : Si vous parlez français, des services d'aide linguistique vous sont proposés gratuitement. Appelez le ${phone}.` },
  { lang: 'ru', name: 'Русский (Russian)', text: `ВНИМАНИЕ: Если вы говорите на русском языке, то вам доступны бесплатные услуги перевода. Звоните ${phone}.` },
  { lang: 'hi', name: 'हिंदी (Hindi)', text: `ध्यान दें: यदि आप हिंदी बोलते हैं तो आपके लिए मुफ्त में भाषा सहायता सेवाएं उपलब्ध हैं। ${phone} पर कॉल करें।` },
  { lang: 'de', name: 'Deutsch (German)', text: `ACHTUNG: Wenn Sie Deutsch sprechen, stehen Ihnen kostenlos sprachliche Hilfsdienstleistungen zur Verfügung. Rufnummer: ${phone}.` },
  { lang: 'bn', name: 'বাংলা (Bengali)', text: `লক্ষ্য করুনঃ যদি আপনি বাংলা, কথা বলতে পারেন, তাহলে নিঃখরচায় ভাষা সহায়তা পরিষেবা উপলব্ধ আছে। ফোন করুন ${phone}।` },
];

export default function Page() {
  const crc = site.civilRightsCoordinator;
  return (
    <LegalPage eyebrow="Your rights" title="Nondiscrimination notice and free language help">
      <p>
        {site.legalName} complies with applicable federal civil rights laws and does not discriminate on the basis of race, color, national origin (including
        limited English proficiency and primary language), age, disability, or sex. {site.shortName} does not exclude people or treat them differently because of
        any of these.
      </p>

      <h2>Free help we provide</h2>
      <h3>For people with disabilities</h3>
      <ul>
        <li>Qualified sign language interpreters.</li>
        <li>Written information in other formats, such as large print, audio, and accessible electronic formats.</li>
        <li>Other reasonable changes to how we provide services, when needed.</li>
      </ul>
      <h3>For people whose primary language is not English</h3>
      <ul>
        <li>Qualified interpreters.</li>
        <li>Information written in other languages.</li>
      </ul>
      <p>
        These services are free. To ask for them, call <PhoneLink phone={site.phone} /> or tell any staff member.
      </p>

      <h2>Civil rights coordinator</h2>
      <p>
        <Fact value={crc.name} />
        <br />
        {site.legalName}, {addressOneLine}
        <br />
        Phone: <PhoneLink phone={crc.phone} />
        <br />
        Email: <EmailLink email={crc.email} />
      </p>

      <h2>How to file a grievance</h2>
      <p>
        If you believe {site.shortName} failed to provide these services or discriminated against you in another way, you can file a grievance with our civil rights
        coordinator in person, by mail, by phone or by email. If you need help filing a grievance, the civil rights coordinator can help you.
      </p>
      <p>
        You can also file a civil rights complaint with the U.S. Department of Health and Human Services, Office for Civil Rights, electronically through the
        Office for Civil Rights Complaint Portal at <a href="https://ocrportal.hhs.gov/ocr/portal/lobby.jsf">ocrportal.hhs.gov/ocr/portal/lobby.jsf</a>, or by mail
        or phone at: U.S. Department of Health and Human Services, 200 Independence Avenue SW, Room 509F, HHH Building, Washington, DC 20201; 1-800-368-1019,
        800-537-7697 (TDD). Complaint forms are available at <a href="https://www.hhs.gov/ocr/office/file/index.html">www.hhs.gov/ocr/office/file/index.html</a>.
      </p>

      <h2>Language assistance</h2>
      <p>Free language help is available. The notices below say so in other languages.</p>
      <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
        {taglines(site.phone).map((t) => (
          <li key={t.lang} style={{ marginBottom: '1rem' }}>
            <strong>{t.name}:</strong>{' '}
            <span lang={t.lang} dir={t.rtl ? 'rtl' : undefined} style={{ display: 'block' }}>
              {t.text}
            </span>
          </li>
        ))}
      </ul>
    </LegalPage>
  );
}
