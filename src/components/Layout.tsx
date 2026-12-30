import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarMonogramSilverMedia from "@/components/navbars/NavbarMonogramSilverMedia";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";
import CookieConsent from "@/components/legal/CookieConsent";
import { CookieConsentProvider } from "@/components/legal/CookieConsentProvider";
import { useCookieConsent } from "@/components/legal/cookieConsentState";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function LayoutShell() {
  const { openSettings } = useCookieConsent();

  return (
    <div
      className="relative isolate flex min-h-svh flex-col bg-background text-foreground"
      data-button="silver"
      data-card="filled"
      data-pattern="contour"
    >
      <ScrollManager />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header data-webild-section="Header">
        <NavbarMonogramSilverMedia
          brand="Galactic Web Development"
          navItems={[
            {
              name: "About",
              href: "/#about",
            },
            {
              name: "Services",
              href: "/#services",
            },
            {
              name: "Previews",
              href: "/#previews",
            },
            {
              name: "Process",
              href: "/#process-two-voice-steps",
            },
            {
              name: "Pricing",
              href: "/#pricing-silver-tiers",
            },
            {
              name: "Contact",
              href: "/#contact-visit-slab",
            },
          ]}
          primaryButton={{
            text: "Send an inquiry",
            href: "/#contact-visit-slab",
          }}
          contact={[
            {
              label: "galacticwebdevelopment@gmail.com",
              href: "mailto:galacticwebdevelopment@gmail.com",
            },
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/ade9a46d-d36b-4d99-a399-e65d9838a9b6-1798647805126.svg"
        />
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-grow outline-none"
        data-button="silver"
        data-card="filled"
        data-pattern="contour"
      >
        <Outlet />
      </main>

      <div data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          brand="Galactic Web Development"
          email="galacticwebdevelopment@gmail.com"
          copyright="© 2026 Galactic Web Development · Operated by Gradie Luhuta · Ireland"
          titleHeavy="Launch faster,"
          titleSerif="go further."
          imageSrc="https://img.b2bpic.net/free-photo/smiling-girl-student-looking-camera-sitting-cafe-table_1163-5164.jpg"
          imageAlt="Smiling person seated at a cafe table working on a laptop"
          pagesTitle="Agency"
          pages={[
            {
              label: "Home",
              href: "/#hero",
            },
            {
              label: "About",
              href: "/#about",
            },
            {
              label: "Services",
              href: "/#services",
            },
            {
              label: "Previews",
              href: "/#previews",
            },
            {
              label: "Pricing",
              href: "/#pricing-silver-tiers",
            },
            {
              label: "Contact",
              href: "/#contact-visit-slab",
            },
          ]}
          socialsTitle="Legal"
          socials={[
            {
              label: "Privacy",
              href: "/privacy-policy",
            },
            {
              label: "Terms",
              href: "/terms",
            },
            {
              label: "Cookies",
              href: "/cookie-policy",
            },
            {
              label: "Refunds",
              href: "/refund-policy",
            },
            {
              label: "Credits",
              href: "/legal-notice",
            },
          ]}
          buttonText="Send an inquiry"
          buttonHref="/#contact-visit-slab"
          legal={[
            {
              label: "Privacy policy",
              href: "/privacy-policy",
            },
            {
              label: "Terms & conditions",
              href: "/terms",
            },
            {
              label: "Cookie policy",
              href: "/cookie-policy",
            },
            {
              label: "Refund policy",
              href: "/refund-policy",
            },
            {
              label: "Legal notice & credits",
              href: "/legal-notice",
            },
            {
              label: "Cookie settings",
              onClick: openSettings,
            },
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/ade9a46d-d36b-4d99-a399-e65d9838a9b6-1798647805126.svg"
        />
      </div>

      <CookieConsent />
    </div>
  );
}

export default function Layout() {
  return (
    <CookieConsentProvider>
      <LayoutShell />
    </CookieConsentProvider>
  );
}
