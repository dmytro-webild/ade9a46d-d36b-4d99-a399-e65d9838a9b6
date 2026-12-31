import { Link } from "react-router-dom";
import LegalPageLayout, { type LegalSectionItem } from "@/components/legal/LegalPageLayout";

const sections: LegalSectionItem[] = [
  {
    id: "about-these-terms",
    heading: "About these terms & contracting parties",
    content: (
      <>
        <p>
          These Terms &amp; Conditions apply to your use of this website and to any web design, development, or ongoing website support services provided by <strong>Galactic Web Development</strong>, operated by <strong>Gradie Luhuta</strong> (Ireland, Ulster region). Contact:{" "}
          <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>.
        </p>
        <p>
          Where a client commissions work, a written project proposal or invoice confirms the exact deliverables, timeline, and fees. If any term in a signed written agreement conflicts with these general terms, the written agreement takes priority.
        </p>
        <p>
          Note on legal capacity: until January 30, 2027, Gradie Luhuta is under 18. Formal commercial contracts entered prior to that date may be co-signed or authorised by a parent or legal guardian where required by applicable law so both parties have full contractual clarity.
        </p>
      </>
    ),
  },
  {
    id: "services-and-packages",
    heading: "Services, Founding Offer & monthly support plans",
    content: (
      <>
        <p>
          Galactic Web Development provides custom website design, front-end build, launch setup, and ongoing updates/support. Every website package includes a <strong>monthly ongoing support plan</strong> covering reasonable routine content edits, minor layout adjustments, and ongoing care as agreed in your project scope (<strong>€50/month</strong> for Founding Offer and Starter, <strong>€100/month</strong> for Pro, and <strong>€200/month</strong> for Scale).
        </p>
        <ul>
          <li>
            <strong>Founding Offer:</strong> available strictly to the first 2 paying clients at a <strong>€200 one-time build fee plus the €50/month ongoing support plan</strong>. Availability is confirmed only once accepted in writing.
          </li>
          <li>
            <strong>Other packages:</strong> prices listed on this site for Starter (€499 + €50/month), Pro (€999 + €100/month), and Scale (€1,499 + €200/month) packages are indicative guides until confirmed in a tailored written quote.
          </li>
          <li>
            <strong>Exclusions unless quoted separately:</strong> domain registration fees, paid hosting upgrades, paid third-party plugins or stock media licences, custom photography, copywriting, e-commerce transaction fees, and legal drafting.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "client-responsibilities",
    heading: "Client responsibilities & supplied content",
    content: (
      <ul>
        <li>
          You agree to provide accurate business details, text, logos, photos, and approvals in a timely manner so agreed milestones can be met.
        </li>
        <li>
          You confirm that you own, or have permission and a valid licence to use, every logo, photo, video, font, review, or piece of text you ask us to publish on your website.
        </li>
        <li>
          You remain responsible for ensuring your own published business site complies with any industry-specific regulations, tax disclosures, consumer notices, and privacy policies required for your trade.
        </li>
      </ul>
    ),
  },
  {
    id: "payments",
    heading: "Pricing, invoicing & payment terms",
    content: (
      <>
        <p>
          All prices shown on this website are stated in <strong>Euro (€)</strong>. Unless stated otherwise on your invoice, prices reflect the total fee charged by Galactic Web Development (VAT status is confirmed on each invoice if applicable).
        </p>
        <p>
          Payment schedules for one-time builds (such as deposits or milestone instalments) and billing dates for your monthly support plan are confirmed in writing before work begins. Late or missed monthly payments may pause non-urgent updates or managed services until the balance is settled.
        </p>
        <p>
          For cancellations and refunds, please read our{" "}
          <Link to="/refund-policy">Refund Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    heading: "Intellectual property & image copyright",
    content: (
      <>
        <p>
          <strong>This website:</strong> the Galactic Web Development logo, brand name, written story copy, custom code, and Gradie Luhuta&apos;s personal podium photographs may not be copied, scraped, or reused without written permission. Third-party stock photographs displayed on this site remain the copyright of their respective creators and licensors. See{" "}
          <Link to="/legal-notice">Legal Notice &amp; Credits</Link> for full details.
        </p>
        <p>
          <strong>Client websites:</strong> once all agreed build fees are paid in full, ownership of the custom visual design and bespoke content created specifically for your project transfers to you. Underlying open-source libraries, reusable developer tools, and third-party stock assets/fonts remain subject to their respective licences.
        </p>
      </>
    ),
  },
  {
    id: "no-guarantees",
    heading: "No guaranteed rankings or revenue",
    content: (
      <p>
        We build clean, mobile-friendly websites with sound on-page structure and accessibility considerations. However, we cannot guarantee specific Google search rankings, visitor numbers, leads, conversion rates, or revenue outcomes, as those depend on search algorithms, market competition, advertising, and your business operations.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    content: (
      <>
        <p>
          Nothing in these terms limits or excludes liability that cannot legally be limited or excluded under Irish, EU, or UK law — including liability for death or personal injury caused by negligence, fraud, fraudulent misrepresentation, or statutory consumer rights that cannot be waived.
        </p>
        <p>
          Subject to that exception, Galactic Web Development is not liable for indirect or consequential loss (such as lost profits, lost business, or loss of data) arising from your use of this site or delays caused by third-party hosting providers, domain registrars, or client-supplied materials. For paid commercial projects, our total liability under any contract is capped at the total fees paid by you for the specific project in the 12 months preceding the claim.
        </p>
      </>
    ),
  },
  {
    id: "termination-and-law",
    heading: "Cancellation, disputes & governing law",
    content: (
      <>
        <p>
          Either party may end an ongoing monthly support plan by emailing{" "}
          <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>{" "}
          with at least 14 days&apos; notice before the next billing date. Project cancellation terms and consumer cooling-off rights are explained in our{" "}
          <Link to="/refund-policy">Refund Policy</Link>.
        </p>
        <p>
          If a concern arises, please email us first so we can work toward a fair resolution informally. These terms are governed by the <strong>laws of Ireland</strong>, and Irish courts have jurisdiction — without removing any mandatory statutory protections that apply if you are a consumer habitually resident in Northern Ireland, the UK, or another EU member state.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      titleHeavy="Terms &"
      titleSerif="conditions"
      summary="The clear rules covering use of this website, project packages, the monthly support plans, intellectual property, liability, and governing law."
      sections={sections}
      currentPath="/terms"
    />
  );
}
