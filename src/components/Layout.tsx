import { Outlet } from "react-router-dom";
import NavbarMonogramSilverMedia from "@/components/navbars/NavbarMonogramSilverMedia";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="contour">
      <header data-webild-section="Header">
        <NavbarMonogramSilverMedia
          brand="Galactic Web Development"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process-two-voice-steps"
            },
            {
              name: "Pricing",
              href: "#pricing-silver-tiers"
            },
            {
              name: "Contact",
              href: "#contact-visit-slab"
            }
          ]}
          primaryButton={{
            text: "Send an inquiry",
            href: "#contact-visit-slab"
          }}
          contact={[
            {
              label: "galacticwebdevelopment@gmail.com",
              href: "mailto:galacticwebdevelopment@gmail.com"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/ade9a46d-d36b-4d99-a399-e65d9838a9b6-1798647805126.svg"
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="contour">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          brand="Galactic Web Development"
          email="galacticwebdevelopment@gmail.com"
          titleHeavy="Launch faster,"
          titleSerif="go further."
          imageSrc="https://img.b2bpic.net/free-photo/smiling-girl-student-looking-camera-sitting-cafe-table_1163-5164.jpg"
          imageAlt="Developer working on a laptop for Galactic Web Development"
          pagesTitle="Agency"
          pages={[
            {
              label: "Home",
              href: "#hero"
            },
            {
              label: "About",
              href: "#about"
            },
            {
              label: "Services",
              href: "#services"
            },
            {
              label: "Pricing",
              href: "#pricing-silver-tiers"
            },
            {
              label: "Contact",
              href: "#contact-visit-slab"
            }
          ]}
          socialsTitle="Follow Gradie"
          socials={[
            {
              label: "Instagram",
              href: "#"
            },
            {
              label: "LinkedIn",
              href: "#"
            },
            {
              label: "X",
              href: "#"
            },
            {
              label: "GitHub",
              href: "#"
            }
          ]}
          buttonText="Send an inquiry"
          buttonHref="#contact-visit-slab"
          legal={[
            {
              label: "Privacy policy",
              href: "#"
            },
            {
              label: "Terms of service",
              href: "#"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/ade9a46d-d36b-4d99-a399-e65d9838a9b6-1798647805126.svg"
        />
      </footer>
    </div>
  );
}
