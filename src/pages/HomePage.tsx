import HeroShrinkSignedCardMedia from "@/components/sections/hero/HeroShrinkSignedCardMedia";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import AboutFounderStory from "@/components/sections/about/AboutFounderStory";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import WebsitePreviewsShowcase, { type PreviewSiteItem } from "@/components/sections/previews/WebsitePreviewsShowcase";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import ContactVisitSlab from "@/components/sections/contact/ContactVisitSlab";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import indoorPodiumPhoto from "@/assets/story-indoor-championships.png";
import maryPetersPodiumPhoto from "@/assets/story-mary-peters-track.png";

const PREVIEW_WEBSITES: PreviewSiteItem[] = [
  {
    id: "northline-fitness",
    title: "Northline Fitness",
    category: "Coaching & Performance",
    tierLabel: "Starter concept · €499",
    description: "High-energy single-page site designed to turn visitors into booked training sessions fast.",
    mockHandle: "northline-concept",
    imageSrc: "photo://athlete sprinting on a modern dark indoor running track under dramatic blue lighting",
    imageAlt: "Athlete sprinting along a dark indoor running track with dramatic overhead lighting",
    accentColor: "#3b8cff",
    bgTone: "#0d0f14",
    inkTone: "#f3f5f8",
    mutedTone: "#9ca4b3",
    cardTone: "#151923",
    heroEyebrow: "Strength & Speed Coaching",
    heroHeadline: "Train with intent. Run faster.",
    heroSubtext: "Structured 1-to-1 coaching programmes built around measurable progress, recovery, and race-day confidence.",
    heroCta: "Book trial",
    navLinks: ["Programmes", "Results", "Schedule"],
    sectionTitle: "Built around your goals",
    highlights: [
      { title: "Personal plans", detail: "Weekly sessions shaped around your sport, schedule, and recovery." },
      { title: "Track metrics", detail: "Simple check-ins so you can clearly see strength and speed gains." },
      { title: "Direct access", detail: "Clear feedback between sessions without waiting days for replies." },
    ],
    ctaLine: "Ready to start your next training block?",
  },
  {
    id: "harbour-roast",
    title: "Harbour Roast",
    category: "Specialty Coffee",
    tierLabel: "Pro concept · €999",
    description: "Warm editorial multi-page store showcase highlighting single-origin roasts and subscriptions.",
    mockHandle: "harbour-roast-concept",
    imageSrc: "photo://artisan pour over coffee brewing in a moody minimalist specialty coffee bar",
    imageAlt: "Fresh pour-over coffee being brewed in a minimalist specialty coffee bar",
    accentColor: "#d99b52",
    bgTone: "#14110f",
    inkTone: "#f6f1ea",
    mutedTone: "#b5a899",
    cardTone: "#1e1915",
    heroEyebrow: "Small-Batch Roastery",
    heroHeadline: "Roasted fresh every Monday.",
    heroSubtext: "Seasonal single-origin beans sourced carefully and shipped straight from our roastery to your morning cup.",
    heroCta: "Shop beans",
    navLinks: ["Roasts", "Subscriptions", "Story"],
    sectionTitle: "Crafted for daily rituals",
    highlights: [
      { title: "Seasonal menu", detail: "Rotating lots highlighting bright citrus, cocoa, and stone-fruit notes." },
      { title: "Flexible delivery", detail: "Pause, skip, or swap grind size anytime in two quick taps." },
      { title: "Wholesale ready", detail: "Dedicated trade page making cafe enquiries effortless." },
    ],
    ctaLine: "Bring freshly roasted coffee straight to your door.",
  },
  {
    id: "solis-architecture",
    title: "Solis Studio",
    category: "Architecture & Interiors",
    tierLabel: "Pro concept · €999",
    description: "Calm, portfolio-led site engineered to let architectural photography breathe across every screen.",
    mockHandle: "solis-studio-concept",
    imageSrc: "photo://modern minimalist concrete and warm oak architectural house interior with natural daylight",
    imageAlt: "Modern architectural living space featuring concrete, warm oak, and wide daylight windows",
    accentColor: "#684d27",
    bgTone: "#f4f2ee",
    inkTone: "#161616",
    mutedTone: "#5f5b55",
    cardTone: "#eae6df",
    heroEyebrow: "Residential Architecture",
    heroHeadline: "Spaces shaped by daylight.",
    heroSubtext: "Thoughtful homes, extensions, and calm interiors designed around how people actually live and gather.",
    heroCta: "View work",
    navLinks: ["Projects", "Approach", "Contact"],
    sectionTitle: "Designed from the ground up",
    highlights: [
      { title: "Concept studies", detail: "Clear spatial sketches and material boards before plans are locked." },
      { title: "Full planning", detail: "Drawings, specs, and project notes kept organised in one place." },
      { title: "Built to last", detail: "Natural materials chosen for light, warmth, and long-term durability." },
    ],
    ctaLine: "Planning a renovation or new build this year?",
  },
  {
    id: "kestrel-physio",
    title: "Kestrel Physio",
    category: "Sports Recovery Clinic",
    tierLabel: "Founding Offer concept · €200",
    description: "Clean, reassuring clinic site built for fast mobile loading and frictionless appointment requests.",
    mockHandle: "kestrel-physio-concept",
    imageSrc: "photo://bright clean modern sports physiotherapy treatment room minimalist interior",
    imageAlt: "Clean modern sports physiotherapy treatment room with natural light",
    accentColor: "#2bb5a0",
    bgTone: "#0f1517",
    inkTone: "#f1f6f6",
    mutedTone: "#9ab0b3",
    cardTone: "#162024",
    heroEyebrow: "Sports Injury & Rehab",
    heroHeadline: "Get back moving with confidence.",
    heroSubtext: "Clear diagnosis, hands-on treatment, and realistic rehab exercises tailored to runners, lifters, and active adults.",
    heroCta: "Book slot",
    navLinks: ["Treatments", "Pricing", "FAQ"],
    sectionTitle: "Straightforward care, zero jargon",
    highlights: [
      { title: "Full assessment", detail: "60-minute initial visit focused on the real cause of your pain." },
      { title: "Return to sport", detail: "Step-by-step loading plans built around your training calendar." },
      { title: "Easy booking", detail: "Mobile-first request form so clients can reach out in seconds." },
    ],
    ctaLine: "Start your recovery plan this week.",
  },
  {
    id: "vektor-flow",
    title: "Vektor Flow",
    category: "SaaS & Digital Product",
    tierLabel: "Scale concept · €1,499",
    description: "Sharp dark-mode product site built for software teams showcasing workflows, pricing, and demos.",
    mockHandle: "vektor-flow-concept",
    imageSrc: "photo://sleek dark mode analytics dashboard glowing on a modern minimalist desk monitor",
    imageAlt: "Dark-mode software dashboard displayed on a clean minimalist monitor setup",
    accentColor: "#6e8bff",
    bgTone: "#090b12",
    inkTone: "#f2f4fb",
    mutedTone: "#959db8",
    cardTone: "#121625",
    heroEyebrow: "Team Workflow Platform",
    heroHeadline: "Ship projects without the chaos.",
    heroSubtext: "Keep tasks, timelines, and client updates in one lightning-fast workspace your whole team enjoys opening.",
    heroCta: "Start free",
    navLinks: ["Features", "Pricing", "Docs"],
    sectionTitle: "Everything moving in sync",
    highlights: [
      { title: "Live boards", detail: "Track milestones and blockers instantly without endless status meetings." },
      { title: "Client portals", detail: "Share crisp progress views with stakeholders in a single link." },
      { title: "Fast search", detail: "Find every file, note, and decision across projects in milliseconds." },
    ],
    ctaLine: "Bring clarity to every sprint and launch.",
  },
  {
    id: "carrow-bakery",
    title: "Carrow Bakery",
    category: "Food & Hospitality",
    tierLabel: "Starter concept · €499",
    description: "Tactile, inviting showcase putting fresh menus, opening times, and event orders front and centre.",
    mockHandle: "carrow-bakery-concept",
    imageSrc: "photo://artisan sourdough bread loaves dusted with flour on a dark rustic wooden table",
    imageAlt: "Freshly baked sourdough loaves lightly dusted with flour on a rustic wooden counter",
    accentColor: "#8f3a0e",
    bgTone: "#f7f3ec",
    inkTone: "#1f1914",
    mutedTone: "#6b5f54",
    cardTone: "#ede6da",
    heroEyebrow: "Sourdough & Pastry",
    heroHeadline: "Slow-fermented. Baked at dawn.",
    heroSubtext: "Crisp crust country loaves, laminated pastries, and seasonal bakes made daily using stoneground flour.",
    heroCta: "See menu",
    navLinks: ["Menu", "Catering", "Visit"],
    sectionTitle: "Fresh from the oven daily",
    highlights: [
      { title: "Daily loaves", detail: "Country white, seeded rye, and rosemary focaccia ready every morning." },
      { title: "Weekend bakes", detail: "Small-batch cardamom knots and fruit galettes until sold out." },
      { title: "Event orders", detail: "Quick enquiry form for brunch tables, cafes, and gatherings." },
    ],
    ctaLine: "Pre-order loaves or plan your next event table.",
  },
];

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
          eyebrow="Built to go the distance"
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
          imageSrc="https://img.b2bpic.net/free-photo/metallic-holographic-background_23-2148862199.jpg"
          imageAlt="Abstract blue digital light streaks across a dark metallic background"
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
          text="I am Gradie Luhuta, a 17-year-old athlete building fast websites to fund my track dream."
          serifWords={[
            "athlete",
            "dream"
          ]}
          showSatellite
        />
      </div>

      <div id="story" data-webild-section="AboutFounderStory" data-webild-section-id="AboutFounderStory-1" data-section="story">
        <AboutFounderStory
          label="Behind the business"
          titleHeavy="Track ambition,"
          titleSerif="self-funded."
          facts={[
            { label: "Age", value: "17 (turning 18 on Jan 30, 2027)" },
            { label: "Club", value: "Finn Valley AC" },
            { label: "Title", value: "Ulster Long Jump Champion" },
            { label: "Focus", value: "Custom sites, built for speed" }
          ]}
          paragraphs={[
            "Competing at a serious level in track and field is far harder than most people realise — not because of the training, but because of the cost. Spikes, gear, travel, overnight trips to meets, entry fees, and recovery add up fast when you are chasing big marks.",
            "Right now I am 17 — turning 18 on January 30, 2027 — training with Finn Valley AC as the current Ulster long jump champion. At this stage of athletics, you do not get handed a salary. If you want to keep progressing, travelling to stronger competitions, and showing up properly equipped, you have to find a way to back yourself.",
            "That is why I built Galactic Web Development. Instead of waiting for funding to appear, I am putting the same focus and consistency I bring to the runway into building fast, clean websites — funding my sporting journey honestly through real work that helps clients show up sharply and reach people online."
          ]}
          primaryButton={{
            text: "Claim €200 founding offer",
            href: "#pricing-silver-tiers"
          }}
          secondaryButton={{
            text: "Email me directly",
            href: "mailto:galacticwebdevelopment@gmail.com"
          }}
          photos={[
            {
              src: indoorPodiumPhoto,
              alt: "Gradie Luhuta in blue singlet number 506 standing on the second-place podium at an indoor athletics championship, other athletes and official blurred for privacy",
              caption: "Indoor Championships — 2nd place (#506)",
              detail: "Blue singlet · left podium",
              aspectClassName: "aspect-[486/630]"
            },
            {
              src: maryPetersPodiumPhoto,
              alt: "Gradie Luhuta in blue singlet number 199 standing on the first-place podium at Mary Peters Track, other athletes and official blurred for privacy",
              caption: "Mary Peters Track — 1st place (#199)",
              detail: "Blue singlet · centre podium",
              aspectClassName: "aspect-[1079/1334]"
            }
          ]}
          pillars={[
            {
              heavy: "Why back a",
              serif: "young athlete",
              intro: "Choosing Galactic Web Development does more than launch your website — it backs real effort and ambition from the ground up.",
              points: [
                "Your project directly helps cover real athletics expenses: gear, spikes, travel, competition trips, and training costs.",
                "You are investing in a 17-year-old entrepreneur willing to work for his future rather than sit back and wait for support.",
                "Because I am building my reputation from day one, every single client gets my full attention — no agency layers or shortcuts.",
                "Working directly with me means you get a founder right in your corner who wants both your project and my sporting career to succeed."
              ]
            },
            {
              heavy: "What I bring",
              serif: "to every project",
              intro: "Track discipline translates directly into how I design, build, communicate, and look after every site.",
              points: [
                "Fast, mobile-first websites designed so visitors can quickly see what you offer and get in touch.",
                "Athlete-level consistency: clear timelines, honest communication in plain English, and work delivered when promised.",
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
              imageSrc: "https://img.b2bpic.net/free-photo/european-business-man-white-shirt-does-distance-work_343596-2527.jpg",
              imageAlt: "Person working remotely on a laptop in a bright room",
              href: "#pricing-silver-tiers",
              linkText: "See packages"
            },
            {
              serif: "Clean",
              title: "Design",
              description: "Custom, mobile-friendly design focused on making it easy for visitors to get in touch.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-black-outfit-sitting-white-background_23-2151982092.jpg",
              imageAlt: "Business owner seated in a minimalist studio setting",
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

      <div id="previews" data-webild-section="WebsitePreviewsShowcase" data-webild-section-id="WebsitePreviewsShowcase-1" data-section="previews">
        <WebsitePreviewsShowcase
          eyebrow="Concept previews"
          heavyTitle="Example"
          serifTitle="websites"
          description="Sample builds showing the speed, layout, and style we can craft for your brand. Drag the 3D showcase to explore or inspect any concept on desktop and mobile."
          items={PREVIEW_WEBSITES}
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
          imageSrc="https://img.b2bpic.net/free-photo/portrait-white-man-sitting-table_482257-123504.jpg"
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
