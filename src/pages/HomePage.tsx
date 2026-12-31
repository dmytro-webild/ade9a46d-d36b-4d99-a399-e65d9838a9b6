import HeroShrinkSignedCardMedia from "@/components/sections/hero/HeroShrinkSignedCardMedia";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import AboutFounderStory from "@/components/sections/about/AboutFounderStory";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import ContactVisitSlab from "@/components/sections/contact/ContactVisitSlab";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import indoorPodiumPhoto from "@/assets/story-indoor-championships.png";
import maryPetersPodiumPhoto from "@/assets/story-mary-peters-track.png";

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
