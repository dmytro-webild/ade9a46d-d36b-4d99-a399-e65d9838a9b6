import { Link } from "react-router-dom";
import LegalPageLayout, { type LegalSectionItem } from "@/components/legal/LegalPageLayout";

const sections: LegalSectionItem[] = [
  {
    id: "business-details",
    heading: "Business & operator details",
    content: (
      <div className="kit-card border border-border p-5 sm:p-6">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <dt className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Trading name
            </dt>
            <dd className="text-[length:var(--text-body)] font-semibold text-foreground">
              Galactic Web Development
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Operated by
            </dt>
            <dd className="text-[length:var(--text-body)] font-semibold text-foreground">
              Gradie Luhuta (sole founder)
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Contact email
            </dt>
            <dd className="text-[length:var(--text-body)] text-foreground">
              <a href="mailto:galacticwebdevelopment@gmail.com">
                galacticwebdevelopment@gmail.com
              </a>
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Region
            </dt>
            <dd className="text-[length:var(--text-body)] text-foreground">
              Ireland (Ulster region)
            </dd>
          </div>
          <div className="flex flex-col gap-1 sm:col-span-2">
            <dt className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Correspondence address &amp; registration
            </dt>
            <dd className="text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
              Full postal address, direct telephone number, and applicable business/tax registration details are provided on written quotes, project agreements, and invoices, or immediately on request via{" "}
              <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>.
            </dd>
          </div>
        </dl>
      </div>
    ),
  },
  {
    id: "image-copyright",
    heading: "Image copyright & media credits",
    content: (
      <>
        <p>
          Copyright in every photograph, graphic, video, and logo displayed on this website belongs either to Galactic Web Development or to its respective third-party creator/licensor. Nothing on this site may be downloaded, copied, or redistributed without the copyright holder&apos;s permission.
        </p>
        <ul>
          <li>
            <strong>Founder&apos;s podium photographs:</strong> &ldquo;Indoor Championships — 2nd place (#506)&rdquo; and &ldquo;Mary Peters Track — 1st place (#199)&rdquo; are personal photographs provided by Gradie Luhuta, with other athletes&apos; and officials&apos; faces blurred for privacy.
          </li>
          <li>
            <strong>Brand logo &amp; intro video:</strong> generated specifically for Galactic Web Development (&copy; 2026 Galactic Web Development).
          </li>
          <li>
            <strong>Stock photography:</strong> the hero fallback graphic, services images, services cover photo, contact section photo, and footer portrait are third-party stock images hosted via <code>img.b2bpic.net</code>. Copyright remains with the respective photographers and stock licensors.
          </li>
        </ul>
        <p>
          <strong>Copyright or privacy takedown requests:</strong> if you are a copyright owner — or an individual pictured in a photograph on this site — and would like attribution updated or an image removed, email{" "}
          <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>{" "}
          with the page URL and description. Valid requests are addressed promptly.
        </p>
      </>
    ),
  },
  {
    id: "applicable-law",
    heading: "Applicable local laws & jurisdiction",
    content: (
      <>
        <p>
          Galactic Web Development operates from Ireland and serves local businesses in the Ulster region and beyond. Relevant frameworks include:
        </p>
        <ul>
          <li>
            <strong>Ireland / EU:</strong> General Data Protection Regulation (GDPR), Data Protection Act 2018, ePrivacy Regulations (S.I. 336/2011), Consumer Rights Act 2022, Electronic Commerce Act 2000, Copyright and Related Rights Act 2000, and the Registration of Business Names Act 1963 where trading under a business name.
          </li>
          <li>
            <strong>Northern Ireland / United Kingdom (where serving UK clients):</strong> UK GDPR, Data Protection Act 2018, Privacy and Electronic Communications Regulations (PECR), Consumer Rights Act 2015, and the E-Commerce Regulations 2002.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "accessibility",
    heading: "Accessibility statement",
    content: (
      <>
        <p>
          We aim to make this website usable by as many people as possible, including visitors using keyboards, screen readers, zoom, or reduced-motion settings. Measures in place include:
        </p>
        <ul>
          <li>A keyboard-accessible &ldquo;Skip to main content&rdquo; link on every page.</li>
          <li>Semantic headings, landmarks, and descriptive alternative text on meaningful images.</li>
          <li>Visible high-contrast keyboard focus outlines on both dark and light sections.</li>
          <li>Respect for the operating system&apos;s reduced-motion preference.</li>
          <li>Labelled form inputs, inline validation feedback, and clear action button labels.</li>
        </ul>
        <p>
          If you experience any accessibility barrier on this site or need information in an alternative format, please email{" "}
          <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>.
        </p>
      </>
    ),
  },
  {
    id: "other-policies",
    heading: "Other legal pages",
    content: (
      <ul>
        <li>
          <Link to="/privacy-policy">Privacy Policy</Link> — personal data handling, rights, and regulators.
        </li>
        <li>
          <Link to="/terms">Terms &amp; Conditions</Link> — packages, IP, liability, and governing law.
        </li>
        <li>
          <Link to="/cookie-policy">Cookie Policy</Link> — storage audit, third-party requests, and consent controls.
        </li>
        <li>
          <Link to="/refund-policy">Refund Policy</Link> — cancellations, monthly plan notice, and cooling-off rights.
        </li>
      </ul>
    ),
  },
];

export default function LegalNoticePage() {
  return (
    <LegalPageLayout
      titleHeavy="Legal notice"
      titleSerif="& credits"
      summary="Business operator details, image copyright and takedown contact, accessibility commitment, and the local legal frameworks relevant to this website."
      sections={sections}
      currentPath="/legal-notice"
    />
  );
}
