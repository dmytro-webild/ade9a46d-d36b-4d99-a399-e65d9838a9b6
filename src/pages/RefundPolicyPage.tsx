import { Link } from "react-router-dom";
import LegalPageLayout, { type LegalSectionItem } from "@/components/legal/LegalPageLayout";

const sections: LegalSectionItem[] = [
  {
    id: "overview",
    heading: "Fair, clear refund & cancellation terms",
    content: (
      <p>
        This policy explains how cancellations and refunds work for custom website builds (including the €200 Founding Offer) and the <strong>monthly ongoing support plan</strong> (€50/month for Founding Offer and Starter, €100/month for Pro, and €200/month for Scale) offered by Galactic Web Development. Nothing in this policy affects your statutory rights under the Irish Consumer Rights Act 2022 or applicable EU/UK consumer protection law.
      </p>
    ),
  },
  {
    id: "one-time-builds",
    heading: "One-time website build projects",
    content: (
      <ul>
        <li>
          <strong>Before work starts:</strong> if you cancel in writing before design or development begins, any deposit or build fee already paid directly to Galactic Web Development is refunded in full.
        </li>
        <li>
          <strong>After work has begun:</strong> because each website is custom-built for your business, refunds reflect only the portion of work not yet carried out. Any completed design, code, or revision work already delivered is charged fairly against the amount paid, and you receive any remaining unused balance.
        </li>
        <li>
          <strong>After final approval and handover:</strong> once the completed website has been approved, launched, or handed over, the one-time build fee is non-refundable — except where the delivered site fails to match the agreed written specification and cannot be corrected within a reasonable time.
        </li>
      </ul>
    ),
  },
  {
    id: "monthly-support",
    heading: "Monthly ongoing support plan",
    content: (
      <ul>
        <li>
          You can cancel your monthly support plan at any time by emailing{" "}
          <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>{" "}
          with at least <strong>14 days&apos; notice</strong> before your next billing date.
        </li>
        <li>
          Your support plan remains active through the end of the billing period you have already paid for, and no further monthly charge will be taken after cancellation takes effect.
        </li>
        <li>
          Partial months already started are generally non-refundable, unless we fail to deliver the agreed support service.
        </li>
      </ul>
    ),
  },
  {
    id: "cooling-off",
    heading: "14-day cooling-off right (consumer contracts)",
    content: (
      <>
        <p>
          If you purchase services as an individual <strong>consumer</strong> (rather than strictly in the course of your business or trade), EU and Irish distance-selling rules (Consumer Rights Act 2022) normally provide a <strong>14-day cooling-off period</strong> from the day the contract is concluded.
        </p>
        <p>
          If you ask us to begin building your custom website during that 14-day window, we will confirm that request in writing. Should you then cancel within the 14 days, you only owe a proportionate amount for the work performed up to the date you notified us. Once a service has been fully performed with your express prior request and acknowledgement, the right to cancel no longer applies.
        </p>
      </>
    ),
  },
  {
    id: "non-refundable-costs",
    heading: "Non-refundable third-party costs",
    content: (
      <p>
        Costs paid on your behalf to outside providers — such as domain name registrations, third-party hosting subscriptions, paid plugins, or paid stock media licences — cannot be refunded by Galactic Web Development once purchased, because those providers control their own billing and refund rules.
      </p>
    ),
  },
  {
    id: "how-to-request",
    heading: "How to request a cancellation or refund",
    content: (
      <>
        <p>
          Email{" "}
          <a href="mailto:galacticwebdevelopment@gmail.com">galacticwebdevelopment@gmail.com</a>{" "}
          with your name, project name or invoice reference, and a short note explaining your request. We aim to confirm receipt within <strong>2 business days</strong> and process any approved refund to your original payment method within <strong>10 business days</strong>.
        </p>
        <p>
          Also see our <Link to="/terms">Terms &amp; Conditions</Link> and{" "}
          <Link to="/legal-notice">Legal Notice &amp; Credits</Link>.
        </p>
      </>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      titleHeavy="Refund"
      titleSerif="policy"
      summary="Straightforward cancellation and refund terms for one-time website builds, the Founding Offer, and the monthly support plans."
      sections={sections}
      currentPath="/refund-policy"
    />
  );
}
