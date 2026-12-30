import HeroShrinkSignedCardMedia from "@/components/sections/hero/HeroShrinkSignedCardMedia";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import ContactVisitSlab from "@/components/sections/contact/ContactVisitSlab";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDrawMedia from "@/components/loaders/LoaderMonogramDrawMedia";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDrawMedia
        label="Galactic Web Development"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCardMedia" data-webild-section-id="HeroShrinkSignedCardMedia-1" data-section="hero" data-scene>
        <HeroShrinkSignedCardMedia videoSrc="https://storage.googleapis.com/webild/users/user_3OCSAlBqy3cCfl5vY4cGF7exfmd/generated/videos/first-build-ade9a46d-d36b-4d99-a399-e65d9838a9b6-1798647811897.mp4"
          introDelay={2.6}
          eyebrow="Built to go the distance"
          title="Galactic Web Development"
          serifTitle="Fast sites for local businesses"
          primaryButton={{
            text: "Send an inquiry",
            href: "#contact-visit-slab"
          }}
          secondaryButton={{
            text: "Read my story",
            href: "#about"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/metallic-holographic-background_23-2148862199.jpg"
          imageAlt="abstract blue digital light streaks"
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
          text="I am Gradie Luhuta, a young athlete turning track discipline into fast websites."
          serifWords={[
            "athlete",
            "discipline"
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "True",
              title: "Speed",
              description: "Replace slow pages that lose visitors with fast load times tuned for real devices.",
              imageSrc: "https://img.b2bpic.net/free-photo/european-business-man-white-shirt-does-distance-work_343596-2527.jpg",
              imageAlt: "European business man in white shirt does distance work",
              href: "#pricing-silver-tiers",
              linkText: "See packages"
            },
            {
              serif: "Clean",
              title: "Design",
              description: "Swap dated templates and clunky mobile layouts for custom design built to convert.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-black-outfit-sitting-white-background_23-2151982092.jpg",
              imageAlt: "Woman in black outfit sitting on white background",
              href: "#contact-visit-slab",
              linkText: "Send inquiry"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/close-up-notepad-near-laptop_23-2147768840.jpg"
          coverImageAlt="Close-up notepad near laptop"
          caption="Ulster, 2026"
          linkText="Explore"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Galactic Web Development"
          heavyTitle="Trusted"
          serifTitle="By local owners"
          items={[
            {
              quote: "Our old site was slow on phones. Gradie rebuilt it cleanly and calls picked up right away.",
              name: "Chloe Henderson",
              role: "Florist owner",
              imageSrc: "https://img.b2bpic.net/free-photo/urban-lifestyle-concept-young-beautiful-woman-sitting-outdoor-cafe-contemplating-city-life_1258-206062.jpg",
              imageAlt: "Urban lifestyle concept young beautiful woman sitting in outdoor cafe contemplating city life"
            },
            {
              quote: "Clear updates every week and zero jargon. Our new page loads fast for local drivers searching nearby.",
              name: "Ryan Murphy",
              role: "Garage owner",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-student_1303-5178.jpg",
              imageAlt: "African american student"
            },
            {
              quote: "Clients find our services and prices right away now. Messages through the contact form doubled in weeks.",
              name: "Hannah Okafor",
              role: "Hair salon founder",
              imageSrc: "https://img.b2bpic.net/free-photo/urban-meeting-woman-confidence-office-building_1134-851.jpg",
              imageAlt: "urban meeting woman confidence office building"
            },
            {
              quote: "Gradie built our new site ahead of schedule and made it simple. Local inquiries jumped 40% in the first month.",
              name: "Imogen Webb",
              role: "Local business owner",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-eyeglasses-crossed-arms-grey-background_613910-11786.jpg",
              imageAlt: "Attractive blond business woman in a white shirt, eyeglasses and crossed arms over grey background."
            },
            {
              quote: "From the first call to launch day, Gradie kept every promise and fixed small tweaks the same evening.",
              name: "Connor Barnes",
              role: "Electrician",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-young-man-working-laptop-office_23-2148203999.jpg",
              imageAlt: "Serious young man working on laptop at office"
            },
            {
              quote: "Working with a young founder who trains hard and cares about detail gave us real confidence.",
              name: "Abigail Coleman",
              role: "Cafe owner",
              imageSrc: "https://img.b2bpic.net/free-photo/indoor-shot-attractive-young-caucasian-woman-wearing-stylish-eyeglasses-smiling-happily-having-fun-pointing-her-index-finger-sideways_273609-1880.jpg",
              imageAlt: "Indoor shot of attractive young Caucasian woman wearing stylish eyeglasses smiling happily, having fun and pointing her index finger sideways"
            },
            {
              quote: "Clear pricing, clean layout, and quick replies every time. I recommend Gradie to fellow business owners.",
              name: "Jacob Reid",
              role: "Accountant",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-african-american-businessman_74855-1215.jpg",
              imageAlt: "Serious African American businessman"
            }
          ]}
        />
      </div>

      <div id="process-two-voice-steps" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process-two-voice-steps">
        <ProcessTwoVoiceSteps
          title="From first chat"
          serifTitle="to launch day"
          items={[
            {
              title: "Discovery",
              description: "We talk through your business, your customers, and what the site needs to do."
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
          items={[
            {
              name: "Starter",
              price: "£499",
              period: "one-time project",
              description: "A sharp single page to get you found online.",
              features: [
                "1-page landing site",
                "Mobile responsive layout",
                "Local SEO basics",
                "1 month of support"
              ],
              cta: {
                text: "Ask about Starter",
                href: "#contact-visit-slab"
              }
            },
            {
              name: "Pro",
              price: "£999",
              period: "one-time project",
              description: "A full site with custom branding for growing firms.",
              features: [
                "5-page business site",
                "Custom logo and branding",
                "On-page SEO setup",
                "3 months of support"
              ],
              featured: true,
              badge: "Most chosen",
              cta: {
                text: "Ask about Pro",
                href: "#contact-visit-slab"
              }
            },
            {
              name: "Scale",
              price: "£1,499",
              period: "one-time project",
              description: "Expanded reach for businesses selling beyond town.",
              features: [
                "Up to 10 custom pages",
                "Full brand identity kit",
                "Speed and SEO tuning",
                "6 months of support"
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
          openTitle="Direct reply"
          findLabel="Location"
          callLabel="Call"
          writeLabel="Email"
          imageAlt="Portrait of white man sitting at table"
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
          email=""
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
