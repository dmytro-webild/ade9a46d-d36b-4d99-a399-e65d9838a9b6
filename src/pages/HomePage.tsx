import HeroShrinkSignedCardMedia from "@/components/sections/hero/HeroShrinkSignedCardMedia";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import AboutFounderStory from "@/components/sections/about/AboutFounderStory";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import ContactVisitSlab from "@/components/sections/contact/ContactVisitSlab";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <NameWipeLoader
        name="Galactic Web Development"
        logoSrc="https://storage.googleapis.com/webild/generated/logos/ade9a46d-d36b-4d99-a399-e65d9838a9b6-1798647805126.svg"
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCardMedia" data-webild-section-id="HeroShrinkSignedCardMedia-1" data-section="hero" data-scene>
        <HeroShrinkSignedCardMedia videoSrc="https://storage.googleapis.com/webild/users/user_3OCSAlBqy3cCfl5vY4cGF7exfmd/generated/videos/first-build-ade9a46d-d36b-4d99-a399-e65d9838a9b6-1798647811897.mp4"
          introDelay={2.6}
          eyebrow="Built for growing businesses"
          title="Galactic Web Development"
          serifTitle="Fast, custom websites"
          primaryButton={{
            text: "Send an inquiry",
            href: "#contact-visit-slab"
          }}
          secondaryButton={{
            text: "Read my story",
            href: "#about"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/smiling-woman-laptop-office_23-2147650835.jpg"
          imageAlt="young entrepreneur working on laptop"
          marquee={[
            "For others, a site is an expense",
            "For us, it is how you grow"
          ]}
          ariaLabel="Introduction"
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="GWD"
          label="Founder's story"
          text="I am Gradie Luhuta, a 17-year-old entrepreneur building fast websites that help businesses grow."
          serifWords={[
            "entrepreneur",
            "grow"
          ]}
        />
      </div>

      <div id="story" data-webild-section="AboutFounderStory" data-webild-section-id="AboutFounderStory-1" data-section="story">
        <AboutFounderStory
          label="Behind the business"
          titleHeavy="Built young,"
          titleSerif="built to last."
          facts={[
            { label: "Age", value: "17 (turning 18 on Jan 30, 2027)" },
            { label: "Role", value: "Founder & Web Developer" },
            { label: "Base", value: "Ireland (working worldwide)" },
            { label: "Focus", value: "Custom sites, built for speed" }
          ]}
          paragraphs={[
            "Building a real business from scratch at 17 means every project matters — there is no agency cushion, no outsourced hand-off, and no room for shortcuts. Results and reputation come first.",
            "Right now I am 17 — turning 18 on January 30, 2027 — running Galactic Web Development independently from Ireland and working directly with business owners who want a sharper online presence. When you hire me, you are not paying for layers of account managers or bloated retainers. You work straight with the founder designing, coding, and looking after your site.",
            "I started Galactic Web Development to turn technical skill and entrepreneurial drive into real value for clients. Every build is focused on speed, clear messaging, mobile-first design, and making it effortless for visitors to get in touch — with ongoing care built in so your site keeps working hard as your business grows."
          ]}
          primaryButton={{
            text: "Claim €200 founding offer",
            href: "#pricing-silver-tiers"
          }}
          secondaryButton={{
            text: "Email me directly",
            href: "mailto:galacticwebdevelopment@gmail.com"
          }}
          pillars={[
            {
              heavy: "Why work with a",
              serif: "young entrepreneur",
              intro: "Choosing Galactic Web Development means partnering with a founder who treats your business like his own reputation depends on it — because it does.",
              points: [
                "You are working with a driven 17-year-old entrepreneur building a long-term web agency from the ground up — focused on earning results, not chasing quick wins.",
                "Every project goes directly into strengthening the business, tools, and quality of service delivered to clients.",
                "No agency layers or shortcuts — because I am building my reputation from day one, every single client gets my full attention.",
                "Working directly with me means faster decisions, clear priorities, and a founder genuinely invested in helping your business succeed online."
              ]
            },
            {
              heavy: "What I bring",
              serif: "to every project",
              intro: "An entrepreneurial mindset shapes how I design, build, communicate, and look after every site.",
              points: [
                "Fast, mobile-first websites designed so visitors can quickly see what you offer and get in touch.",
                "Business-first consistency: clear timelines, honest communication in plain English, and work delivered when promised.",
                "Direct founder-to-client access — email me directly and you talk straight to the person building and updating your site.",
                "Ongoing care built in: every package includes a monthly plan from €50/month covering updates, edits, and ongoing support as you grow."
              ]
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "True",
              title: "Speed",
              description: "Built to load quickly across phones, tablets, and desktop screens.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-using-digital-tablet_53876-119721.jpg",
              imageAlt: "responsive website design on tablet",
              href: "#pricing-silver-tiers",
              linkText: "See packages"
            },
            {
              serif: "Clean",
              title: "Design",
              description: "Custom, mobile-friendly design focused on making it easy for visitors to get in touch.",
              imageSrc: "https://img.b2bpic.net/free-photo/luminescent-technology-application_23-2151876475.jpg",
              imageAlt: "modern web interface on smartphone",
              href: "#contact-visit-slab",
              linkText: "Send inquiry"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/close-up-notepad-near-laptop_23-2147768840.jpg"
          coverImageAlt="Open notepad and pen beside a laptop during website planning"
          caption="Ulster, 2026"
          linkText="Explore"
        />
      </div>

      <div id="process-two-voice-steps" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process-two-voice-steps">
        <ProcessTwoVoiceSteps
          title="From first chat"
          serifTitle="to launch day"
          items={[
            {
              title: "Discovery",
              description: "We talk through your goals, your audience, and what the site needs to do."
            },
            {
              title: "Build",
              description: "I design and code a fast, custom site with regular check-ins along the way."
            },
            {
              title: "Launch",
              description: "Final testing across devices, domain setup, and a smooth handover."
            }
          ]}
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Clear pricing"
          serifTitle="by package"
          description="Every package comes with a monthly plan for ongoing support, updates, and changes — €50/month for Founding Offer and Starter, €100/month for Pro, and €200/month for Scale. For my first 2 clients, I am building websites for €200 plus €50/month."
          items={[
            {
              name: "Founding Offer",
              price: "€200",
              period: "one-time build + €50/month plan",
              description: "For my first 2 clients only as I launch Galactic Web Development.",
              features: [
                "Custom responsive website",
                "Mobile-first speed & layout",
                "On-page SEO basics",
                "Direct 1-to-1 founder contact",
                "€50/month ongoing support, updates & changes"
              ],
              featured: true,
              badge: "First 2 clients",
              cta: {
                text: "Claim founding spot",
                href: "#contact-visit-slab"
              }
            },
            {
              name: "Starter",
              price: "€499",
              period: "one-time build + €50/month plan",
              description: "A focused single-page website to present your work clearly online.",
              features: [
                "1-page landing site",
                "Mobile responsive layout",
                "On-page SEO basics",
                "€50/month ongoing support, updates & changes"
              ],
              cta: {
                text: "Ask about Starter",
                href: "#contact-visit-slab"
              }
            },
            {
              name: "Pro",
              price: "€999",
              period: "one-time build + €100/month plan",
              description: "A full site with custom branding ready to grow with you.",
              features: [
                "5-page custom website",
                "Custom logo and branding",
                "On-page SEO setup",
                "€100/month ongoing support, updates & changes"
              ],
              cta: {
                text: "Ask about Pro",
                href: "#contact-visit-slab"
              }
            },
            {
              name: "Scale",
              price: "€1,499",
              period: "one-time build + €200/month plan",
              description: "A larger custom website built for bigger ambitions.",
              features: [
                "Up to 10 custom pages",
                "Full brand identity kit",
                "Performance and on-page SEO setup",
                "€200/month ongoing support, updates & changes"
              ],
              cta: {
                text: "Ask about Scale",
                href: "#contact-visit-slab"
              }
            }
          ]}
        />
      </div>

      <div id="contact-visit-slab" data-webild-section="ContactVisitSlab" data-webild-section-id="ContactVisitSlab-1" data-section="contact-visit-slab">
        <ContactVisitSlab
          title="Start"
          serifTitle="Your project"
          description="Send a quick message about your project — or claim one of the first 2 client spots at €200 plus €50/month."
          openTitle="Direct reply"
          findLabel="Location"
          callLabel="Call"
          writeLabel="Email"
          imageAlt="Person seated at a table working"
          nameLabel="Your name"
          emailLabel="Email address"
          dayLabel="Day"
          timeLabel="Time"
          messageLabel="Tell me about your project"
          submitText="Send inquiry"
          sentText="Thanks, I will reply soon"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          imageSrc="https://img.b2bpic.net/free-photo/minimalist-office-interior-design_23-2151826254.jpg"
          address=""
          phone=""
          email="galacticwebdevelopment@gmail.com"
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
