import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import Tilt3DCard from "@/components/kit/Tilt3DCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StoryPhoto = {
  src: string;
  alt: string;
  caption: string;
  detail?: string;
  aspectClassName: string;
};

type StoryPillar = {
  heavy: string;
  serif: string;
  intro: string;
  points: string[];
};

type AboutFounderStoryProps = {
  label?: string;
  titleHeavy?: string;
  titleSerif?: string;
  paragraphs?: string[];
  photos?: StoryPhoto[];
  pillars?: StoryPillar[];
  facts?: { label: string; value: string }[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const StoryPhotoFigure = ({ photo, index, delay = 0 }: { photo: StoryPhoto; index: number; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 0.45, 1], reduce ? [0, 0, 0] : [8, 0, -4]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : index % 2 === 0 ? [28, -20] : [-12, 24]);

  return (
    <div ref={ref} className="[perspective:1200px]">
      <motion.div
        style={{ rotateX, y, transformStyle: "preserve-3d" }}
        className="will-change-transform"
      >
        <motion.figure
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: kit.base, ease: kit.ease, delay }}
          className="flex min-w-0 flex-col gap-3 [transform-style:preserve-3d]"
        >
          <Tilt3DCard maxTilt={6} className="w-full">
            <div
              className={cn(
                "relative isolate w-full overflow-hidden rounded-[var(--radius-image)] bg-muted shadow-[0_1.5rem_3.5rem_-1.25rem_rgba(0,0,0,0.85),inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_24%,transparent)] transition-shadow duration-300 group-hover/tilt:shadow-[0_2rem_4rem_-1.25rem_color-mix(in_srgb,var(--accent)_28%,rgba(0,0,0,0.9)),inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_52%,transparent)]",
                photo.aspectClassName,
              )}
            >
              <Media
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </div>
          </Tilt3DCard>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-accent/45 pt-3 [transform:translateZ(16px)]">
            <p className="text-[length:var(--text-small)] font-medium text-foreground/90">{photo.caption}</p>
            {photo.detail && (
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {photo.detail}
              </p>
            )}
          </figcaption>
        </motion.figure>
      </motion.div>
    </div>
  );
};

const AboutFounderStory = ({
  label = "My journey",
  titleHeavy = "Track ambition,",
  titleSerif = "self-funded.",
  paragraphs = [],
  photos = [],
  pillars = [],
  facts = [],
  primaryButton,
  secondaryButton,
  ariaLabel = "Founder story",
  className,
}: AboutFounderStoryProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative pb-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,6vw,5.5rem)]">
        <div className="grid grid-cols-1 gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
          <div className="flex min-w-0 flex-col gap-[clamp(1.25rem,2.5vw,2rem)]">
            {label && (
              <p className="text-[length:var(--text-label)] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-accent">
                {label}
              </p>
            )}
            <JetexTitle heavy={titleHeavy} serif={titleSerif} serifClassName="text-accent" className="text-[length:var(--text-h1)]" />
            {facts.length > 0 && (
              <Tilt3DCard maxTilt={4} className="mt-2 rounded-[var(--radius-card)]">
                <dl className="grid grid-cols-1 gap-4 rounded-[var(--radius-card)] border border-foreground/12 bg-card/65 p-[clamp(1.25rem,2vw,1.75rem)] shadow-[0_1.25rem_3rem_-1.5rem_rgba(0,0,0,0.8),inset_0_1px_0_0_color-mix(in_srgb,var(--accent)_28%,transparent)] backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-1">
                  {facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col gap-1 border-b border-foreground/10 pb-4 last:border-b-0 last:pb-0">
                      <dt className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        {fact.label}
                      </dt>
                      <dd className="font-serif text-[length:var(--text-h3)] leading-[1.1] text-foreground">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Tilt3DCard>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-[clamp(1.15rem,2vw,1.6rem)]">
            {paragraphs.map((paragraph, i) => (
              <motion.p
                key={paragraph.slice(0, 32)}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.06 }}
                className={cn(
                  "text-pretty [overflow-wrap:anywhere]",
                  i === 0
                    ? "font-serif text-[length:clamp(1.35rem,1.1rem+0.9vw,1.85rem)] leading-[1.3] text-foreground"
                    : "text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/80",
                )}
              >
                {paragraph}
              </motion.p>
            ))}

            {(primaryButton || secondaryButton) && (
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {primaryButton && (
                  <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} className="btn-primary" />
                )}
                {secondaryButton && (
                  <CharacterStaggerButton unstyled text={secondaryButton.text} href={secondaryButton.href} className="btn-secondary" />
                )}
              </div>
            )}
          </div>
        </div>

        {photos.length > 0 && (
          <div className="grid grid-cols-1 gap-[clamp(1.5rem,3.5vw,2.75rem)] md:grid-cols-2 md:items-end">
            {photos.map((photo, i) => (
              <StoryPhotoFigure key={photo.src} photo={photo} index={i} delay={i * 0.12} />
            ))}
          </div>
        )}

        {pillars.length > 0 && (
          <div className="grid grid-cols-1 gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Tilt3DCard key={pillar.heavy} maxTilt={4} className="h-full rounded-[var(--radius-card)]">
                <ColorBlockReveal
                  flow
                  direction="right"
                  colorClassName="bg-current"
                  delay={index * 0.1}
                  className="h-full rounded-[var(--radius-card)]"
                  contentClassName="kit-card flex h-full flex-col gap-[clamp(1.25rem,2vw,1.75rem)] border-t-2 border-accent p-[clamp(1.5rem,3vw,2.5rem)] shadow-[0_1.5rem_3.5rem_-1.75rem_rgba(0,0,0,0.85)]"
                >
                  <div className="flex flex-col gap-3">
                    <JetexTitle
                      as="h3"
                      heavy={pillar.heavy}
                      serif={pillar.serif}
                      serifClassName="text-accent"
                      className="text-[length:var(--text-h2)]"
                    />
                    <p className="max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                      {pillar.intro}
                    </p>
                  </div>
                  <ul className="mt-auto flex flex-col">
                    {pillar.points.map((point, pointIndex) => (
                      <li
                        key={point.slice(0, 32)}
                        className="flex items-start gap-3 border-t border-foreground/12 py-3.5 text-[length:var(--text-body)] leading-[1.45] text-foreground/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 font-serif text-[length:var(--text-body-lg)] italic leading-none text-accent"
                        >
                          {String(pointIndex + 1).padStart(2, "0")}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </ColorBlockReveal>
              </Tilt3DCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutFounderStory;
