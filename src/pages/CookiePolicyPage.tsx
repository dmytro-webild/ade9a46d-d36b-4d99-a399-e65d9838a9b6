import { Link } from "react-router-dom";
import LegalPageLayout, { type LegalSectionItem } from "@/components/legal/LegalPageLayout";
import { useCookieConsent } from "@/components/legal/cookieConsentState";

function CookieSettingsAction() {
  const { openSettings, preferences } = useCookieConsent();
  return (
    <div className="kit-card mt-2 flex flex-col gap-3 border border-border p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1">
        <p className="text-[length:var(--text-body)] font-semibold text-foreground">
          Current preference status
        </p>
        <p className="text-[length:var(--text-small)] text-muted-foreground">
          {preferences
            ? `Saved on ${new Date(preferences.updatedAt).toLocaleDateString("en-IE", { day: "numeric", month: "long", year: "numeric" })} — Strictly necessary: On, Analytics: ${preferences.analytics ? "On (no script active)" : "Off"}, Marketing: ${preferences.marketing ? "On (no script active)" : "Off"}.`
            : "No preference saved yet. Only strictly necessary storage is permitted."}
        </p>
      </div>
      <button type="button" onClick={openSettings} className="btn-primary min-h-11 shrink-0">
        <span className="btn-label">Open cookie settings</span>
      </button>
    </div>
  );
}

export default function CookiePolicyPage() {
  const sections: LegalSectionItem[] = [
    {
      id: "what-are-cookies",
      heading: "What cookies and local storage are",
      content: (
        <p>
          Cookies are small text files placed on your device by a website. Modern browsers also provide <strong>local storage</strong>, which lets a site save simple preferences inside your browser without sending tracking identifiers across other websites. Under the Irish ePrivacy Regulations (S.I. No. 336 of 2011) and UK PECR, non-essential cookies and similar storage require prior opt-in consent.
        </p>
      ),
    },
    {
      id: "what-we-use",
      heading: "Audit of cookies & tracking on this site",
      content: (
        <>
          <p>
            This website sets <strong>no analytics cookies, no advertising cookies, no cross-site tracking cookies, and no social-media pixels</strong>. The only storage created directly by this site is one strictly necessary local-storage entry used to remember your cookie consent choice.
          </p>
          <div className="overflow-x-auto rounded-[var(--radius-card)] border border-border">
            <table className="w-full min-w-[34rem] border-collapse text-left text-[length:var(--text-small)]">
              <thead className="border-b border-border bg-card text-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[var(--label-tracking)]">Name</th>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[var(--label-tracking)]">Type</th>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[var(--label-tracking)]">Purpose</th>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[var(--label-tracking)]">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 font-semibold text-foreground">gwd_cookie_consent</td>
                  <td className="px-4 py-3">Strictly necessary (localStorage)</td>
                  <td className="px-4 py-3">Remembers whether you accepted, rejected, or customised optional cookie categories.</td>
                  <td className="px-4 py-3">Until cleared or updated</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-muted-foreground">Analytics cookies</td>
                  <td className="px-4 py-3">Optional — none active</td>
                  <td className="px-4 py-3">No analytics scripts are installed or loaded on this site.</td>
                  <td className="px-4 py-3">None</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-muted-foreground">Marketing cookies</td>
                  <td className="px-4 py-3">Optional — none active</td>
                  <td className="px-4 py-3">No advertising, pixel, or retargeting tags are installed or loaded on this site.</td>
                  <td className="px-4 py-3">None</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CookieSettingsAction />
        </>
      ),
    },
    {
      id: "third-party-requests",
      heading: "Third-party requests & embeds",
      content: (
        <>
          <p>
            There are <strong>no embedded iframes</strong> (such as YouTube videos, Google Maps, social feeds, or chat widgets) on this website. However, your browser makes direct HTTPS requests to third-party servers to render fonts and hosted media:
          </p>
          <ul>
            <li>
              <strong>Google Fonts (fonts.googleapis.com / fonts.gstatic.com):</strong> delivers the Mona Sans and Instrument Serif typefaces.
            </li>
            <li>
              <strong>Google Cloud Storage (storage.googleapis.com):</strong> serves the site logo and intro video.
            </li>
            <li>
              <strong>Stock photo CDN (img.b2bpic.net):</strong> serves licensed stock imagery used in site sections.
            </li>
          </ul>
          <p>
            These requests do not intentionally set marketing or analytics profiles from this site, though standard server logs (such as IP address) are processed by those hosts to deliver files. See our{" "}
            <Link to="/privacy-policy">Privacy Policy</Link> for more details.
          </p>
        </>
      ),
    },
    {
      id: "manage-browser",
      heading: "How to control or delete cookies in your browser",
      content: (
        <p>
          You can update your preference anytime using the <strong>Cookie settings</strong> button in the footer of every page. You can also inspect, block, or delete cookies and site storage directly in your browser settings (Chrome, Safari, Firefox, or Edge). Blocking strictly necessary storage simply means the cookie banner may reappear on future visits.
        </p>
      ),
    },
  ];

  return (
    <LegalPageLayout
      titleHeavy="Cookie"
      titleSerif="policy"
      summary="Clear disclosure of what browser storage and third-party requests this website uses, plus direct control over your privacy preferences."
      sections={sections}
      currentPath="/cookie-policy"
    />
  );
}
