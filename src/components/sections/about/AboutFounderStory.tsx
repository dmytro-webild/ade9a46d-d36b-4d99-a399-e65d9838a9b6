import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import GradientWaveText from "@/components/showcase/GradientWaveText";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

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

const StoryPhotoFigure = ({ photo, delay = 0 }: { photo: StoryPhoto; delay?: number }) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: kit.base, ease: kit.ease, delay }}
      className="flex min-w-0 flex-col gap-3"
    >
      <div
        className={cn(
          "relative isolate w-full overflow-hidden rounded-[var(--radius-image)] bg-muted",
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
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-accent/45 pt-3">
        <p className="text-[length:var(--text-small)] font-medium text-foreground/90">{photo.caption}</p>
        {photo.detail && (
          <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {photo.detail}
          </p>
        )}
      </figcaption>
    </motion.figure>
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
            <GradientWaveText
              as="h2"
              text={[titleHeavy, titleSerif].filter(Boolean).join(" ")}
              waveColor="var(--accent)"
              startOpacity={0.22}
              start="top 84%"
              end="top 22%"
              waveDuration={0.95}
              scrub={0.85}
              className="block text-left text-[length:var(--text-h1)] leading-[0.9] [overflow-wrap:anywhere]"
            >
              {titleHeavy && <span className="block pb-[0.06em]">{titleHeavy}</span>}
              {titleHeavy && titleSerif ? " " : null}
              {titleSerif && (
                <span className="block pb-[0.06em] font-serif font-normal uppercase tracking-[-0.01em] text-accent [font-stretch:100%]">
                  {titleSerif}
                </span>
              )}
            </GradientWaveText>
            {facts.length > 0 && (
              <dl className="mt-2 grid grid-cols-1 gap-4 border-t border-foreground/15 pt-5 sm:grid-cols-2 lg:grid-cols-1">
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
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-[clamp(1.15rem,2vw,1.6rem)]">
            {paragraphs.map((paragraph, i) => (
              <GradientWaveText
                key={paragraph.slice(0, 32)}
                as="p"
                text={paragraph}
                waveColor="var(--accent)"
                startOpacity={0.24}
                start={i === 0 ? "top 82%" : "top 84%"}
                end={i === 0 ? "bottom 32%" : "bottom 30%"}
                waveDuration={0.95}
                scrub={0.9}
                className={cn(
                  "text-pretty [overflow-wrap:anywhere]",
                  i === 0
                    ? "font-serif text-[length:clamp(1.35rem,1.1rem+0.9vw,1.85rem)] leading-[1.3] text-foreground"
                    : "text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/80",
                )}
              />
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
              <StoryPhotoFigure key={photo.src} photo={photo} delay={i * 0.12} />
            ))}
          </div>
        )}

        {pillars.length > 0 && (
          <div className="grid grid-cols-1 gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-2">
            {pillars.map((pillar, index) => (
              <ColorBlockReveal
                key={pillar.heavy}
                flow
                direction="right"
                colorClassName="bg-current"
                delay={index * 0.1}
                className="h-full rounded-[var(--radius-card)]"
                contentClassName="kit-card flex h-full flex-col gap-[clamp(1.25rem,2vw,1.75rem)] border-t-2 border-accent p-[clamp(1.5rem,3vw,2.5rem)]"
              >
                <div className="flex flex-col gap-3">
                  <GradientWaveText
                    as="h3"
                    text={[pillar.heavy, pillar.serif].filter(Boolean).join(" ")}
                    waveColor="var(--accent)"
                    startOpacity={0.22}
                    start="top 82%"
                    end="top 26%"
                    waveDuration={0.9}
                    scrub={0.85}
                    className="block text-left text-[length:var(--text-h2)] leading-[0.9] [overflow-wrap:anywhere]"
                  >
                    {pillar.heavy && <span className="block pb-[0.06em]">{pillar.heavy}</span>}
                    {pillar.heavy && pillar.serif ? " " : null}
                    {pillar.serif && (
                      <span className="block pb-[0.06em] font-serif font-normal uppercase tracking-[-0.01em] text-accent [font-stretch:100%]">
                        {pillar.serif}
                      </span>
                    )}
                  </GradientWaveText>
                  <GradientWaveText
                    as="p"
                    text={pillar.intro}
                    waveColor="var(--accent)"
                    startOpacity={0.24}
                    start="top 84%"
                    end="bottom 34%"
                    waveDuration={0.9}
                    scrub={0.9}
                    className="max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground"
                  />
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
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutFounderStory;
