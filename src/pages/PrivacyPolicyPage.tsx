import { Link } from "react-router-dom";
import LegalPageLayout, { type LegalSectionItem } from "@/components/legal/LegalPageLayout";

const sections: LegalSectionItem[] = [
  {
    id: "who-we-are",
    heading: "Who we are (Data Controller)",
    content: (
      <>
        <p>
          Galactic Web Development is operated by <strong>Gradie Luhuta</strong>, based in Ireland (Ulster region). For the purposes of the EU General Data Protection Regulation (GDPR), the Irish Data Protection Act 2018, and — where applicable to visitors in Northern Ireland or the United Kingdom — the UK GDPR and UK Data Protection Act 2018, Gradie Luhuta is the data controller responsible for personal data collected through this website.
        </p>
        <p>
          Privacy contact email:{" "}
          <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>.
          A full correspondence address for contractual or data-protection requests is available directly on request via email and is supplied on project agreements and invoices.
        </p>
      </>
    ),
  },
  {
    id: "data-collected",
    heading: "What personal data we collect",
    content: (
      <>
        <p>
          We follow strict data minimisation. We only ask for information needed to respond to your inquiry:
        </p>
        <ul>
          <li>
            <strong>Contact inquiry details:</strong> your name, email address, project message, and confirmation that you consent to us responding to your inquiry.
          </li>
          <li>
            <strong>Direct email correspondence:</strong> any information you choose to include if you email{" "}
            <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>.
          </li>
          <li>
            <strong>Privacy preference record:</strong> stored locally in your browser (not sent to us) so your cookie preference is remembered.
          </li>
          <li>
            <strong>Basic technical request logs:</strong> when you load this site, our hosting provider and third-party media or font providers automatically receive standard connection metadata (such as your IP address, browser type, and requested URL) to deliver the page securely.
          </li>
        </ul>
        <p>
          We do <strong>not</strong> ask for phone numbers, dates of birth, postal addresses, payment card details, or sensitive personal data through this website form, and we do not operate marketing mailing lists.
        </p>
      </>
    ),
  },
  {
    id: "lawful-basis",
    heading: "How and why we use your data",
    content: (
      <>
        <p>We process personal data only where there is a valid lawful basis under GDPR Article 6:</p>
        <ul>
          <li>
            <strong>Consent (Art. 6(1)(a)):</strong> when you tick the consent checkbox on the inquiry form and submit your details so we can reply to your message. You may withdraw consent at any time by emailing us.
          </li>
          <li>
            <strong>Pre-contractual steps &amp; contract (Art. 6(1)(b)):</strong> to prepare quotes, discuss project scope, and deliver web development or ongoing support services if you become a client.
          </li>
          <li>
            <strong>Legitimate interests (Art. 6(1)(f)):</strong> to maintain website security, prevent spam submissions (via a hidden honeypot field), and keep basic records of correspondence.
          </li>
          <li>
            <strong>Legal obligation (Art. 6(1)(c)):</strong> to retain invoices and accounting records where required by tax or commercial law.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "analytics-third-parties",
    heading: "Analytics, third parties & international transfers",
    content: (
      <>
        <p>
          This website does <strong>not</strong> run Google Analytics, Meta Pixel, advertising trackers, session-recording tools, social-media embeds, or chat widgets.
        </p>
        <p>Limited third-party services are involved solely to host and display the site and forward inquiry messages:</p>
        <ul>
          <li>
            <strong>Form delivery service:</strong> forwards your submitted inquiry form to{" "}
            <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>.
          </li>
          <li>
            <strong>Google Fonts:</strong> loads the Mona Sans and Instrument Serif typefaces used on this site. When your browser requests those fonts, your IP address is transmitted to Google servers.
          </li>
          <li>
            <strong>Media &amp; hosting CDNs:</strong> images, video, and the site logo are served from Google Cloud Storage (Webild hosting) and third-party stock image servers (img.b2bpic.net).
          </li>
        </ul>
        <p>
          Where any third-party provider processes technical request data outside the European Economic Area (EEA) or the UK, transfers rely on applicable safeguards such as the EU Standard Contractual Clauses or adequacy decisions where provided by those services.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep your data",
    content: (
      <ul>
        <li>
          <strong>General inquiries that do not become projects:</strong> kept only as long as needed to answer your question and normally deleted within 12 months of the last reply.
        </li>
        <li>
          <strong>Client project records &amp; support messages:</strong> kept for the duration of the project or active monthly plan and up to 2 years afterwards for handover and support reference.
        </li>
        <li>
          <strong>Invoices and tax records:</strong> kept for 6 years (or longer if required by applicable Irish revenue law).
        </li>
        <li>
          <strong>Cookie preference setting:</strong> remains in your browser&apos;s local storage until you clear your browser data or change your preference via Cookie Settings.
        </li>
      </ul>
    ),
  },
  {
    id: "your-rights",
    heading: "Your data protection rights",
    content: (
      <>
        <p>Under the GDPR / UK GDPR, you have the right to:</p>
        <ul>
          <li><strong>Access</strong> the personal data we hold about you.</li>
          <li><strong>Rectify</strong> inaccurate or incomplete personal data.</li>
          <li><strong>Erase</strong> your personal data (&ldquo;right to be forgotten&rdquo;) where there is no legal reason to keep it.</li>
          <li><strong>Restrict</strong> or <strong>object</strong> to certain types of processing.</li>
          <li><strong>Data portability</strong> for information you provided electronically.</li>
          <li><strong>Withdraw consent</strong> at any time without affecting earlier lawful processing.</li>
        </ul>
        <p>
          To exercise any right, email{" "}
          <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>. We aim to reply within one calendar month.
        </p>
      </>
    ),
  },
  {
    id: "complaints",
    heading: "Right to complain to a regulator",
    content: (
      <>
        <p>
          If you are unhappy with how your data is handled, please contact us first so we can resolve the issue. You also have the right to lodge a complaint with your supervisory authority:
        </p>
        <ul>
          <li>
            <strong>Ireland:</strong> Data Protection Commission (DPC) —{" "}
            <a href="https://www.dataprotection.ie" target="_blank" rel="noopener noreferrer">
              dataprotection.ie
            </a>
          </li>
          <li>
            <strong>United Kingdom / Northern Ireland:</strong> Information Commissioner&apos;s Office (ICO) —{" "}
            <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
              ico.org.uk
            </a>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "security-children",
    heading: "Security, automated decisions & age notice",
    content: (
      <>
        <p>
          We take reasonable technical and organisational steps to protect inquiries, including encrypted HTTPS delivery, minimal data collection, and restricted inbox access. No internet transmission can be guaranteed completely immune from risk.
        </p>
        <p>
          We do <strong>not</strong> carry out automated decision-making or profiling. Our web development services are intended for business owners and adults aged 18 or over; we do not knowingly collect personal data from children under 16 via this website.
        </p>
        <p>
          Related documents: <Link to="/cookie-policy">Cookie Policy</Link>,{" "}
          <Link to="/terms">Terms &amp; Conditions</Link>, and{" "}
          <Link to="/legal-notice">Legal Notice &amp; Credits</Link>.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      titleHeavy="Privacy"
      titleSerif="policy"
      summary="How Galactic Web Development collects, uses, protects, and deletes personal data under GDPR, the Irish Data Protection Act 2018, and applicable UK GDPR rules."
      sections={sections}
      currentPath="/privacy-policy"
    />
  );
}
