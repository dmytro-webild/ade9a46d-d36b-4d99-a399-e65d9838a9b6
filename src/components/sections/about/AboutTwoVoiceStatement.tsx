import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import FloatingModelScene from "@/components/kit/FloatingModelScene";
import PlanetGlowBackground from "@/components/backgrounds/PlanetGlowBackground";
import Model39976216 from "@/components/custom/Model39976216";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SATELLITE_MODEL = <Model39976216 />;

type AboutTwoVoiceStatementProps = {
  monogram?: string;
  label?: string;
  text?: string;
  serifWords?: string[];
  showSatellite?: boolean;
  ariaLabel?: string;
  className?: string;
};

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const AboutTwoVoiceStatement = ({
  monogram = "AV",
  label = "Founder's promise",
  text = "Every traveller who flies with us is a guest, not a passenger.",
  serifWords = ["guest", "passenger"],
  showSatellite = false,
  ariaLabel,
  className,
}: AboutTwoVoiceStatementProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const marks = serifWords.map(clean);
  const [active, setActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle scroll-linked rotation so the spacecraft turns smoothly as the visitor scrolls
  const modelProgress = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const modelSpin = useTransform(scrollYProgress, [0, 1], reduce ? [0.45, 0.45] : [-0.4, 1.35]);

  useEffect(() => {
    if (!showSatellite) return;
    const node = stageRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "250px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [showSatellite]);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? label ?? "About"}
      className={cn(
        "relative isolate overflow-x-clip py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      {showSatellite && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_84%,transparent_100%)]"
        >
          <PlanetGlowBackground
            position="center"
            color="#3b8cff"
            highlight="#b7d5ff"
            speed={0.75}
            className="absolute inset-0 opacity-70"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {monogram && (
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="mb-[clamp(1rem,2vw,1.5rem)] font-serif text-[length:var(--text-h3)] italic leading-none text-accent"
          >
            {monogram}
          </motion.p>
        )}
        {label && (
          <p className="mb-[clamp(1.5rem,3vw,2.5rem)] text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
            {label}
          </p>
        )}
        <h2
          aria-label={text}
          className="flex max-w-[18ch] flex-wrap justify-center gap-y-[0.04em] text-[length:var(--text-display)] leading-[0.92] [overflow-wrap:anywhere]"
        >
          {text.split(" ").map((word, i, words) => {
            const serif = marks.includes(clean(word));
            return (
              <div key={i} aria-hidden="true" className="max-w-full">
                <ColorBlockReveal
                  flow
                  direction="right"
                  colorClassName="bg-current"
                  delay={i * 0.035}
                  className="max-w-full"
                  contentClassName={
                    i < words.length - 1 ? "block pb-[0.08em] pr-[0.25em]" : "block pb-[0.08em]"
                  }
                >
                  <div
                    className={
                      serif
                        ? "font-serif font-normal tracking-[-0.01em] text-accent [font-stretch:100%]"
                        : undefined
                    }
                  >
                    {word}
                  </div>
                </ColorBlockReveal>
              </div>
            );
          })}
        </h2>

        {showSatellite && (
          <div
            ref={stageRef}
            className="relative mt-[clamp(2rem,4vw,3.5rem)] h-[45svh] w-full md:h-[clamp(24rem,52svh,38rem)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[8%] top-1/2 h-[65%] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--accent)_22%,transparent)_0%,transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[min(86%,28rem)] w-[min(92%,56rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/15 [transform:perspective(1000px)_rotateX(74deg)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[min(70%,22rem)] w-[min(76%,44rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-foreground/10 [transform:perspective(1000px)_rotateX(74deg)]"
            />
            <FloatingModelScene
              model={SATELLITE_MODEL}
              progress={modelProgress}
              spin={modelSpin}
              started={true}
              active={active}
              reduce={reduce}
              shadow={false}
              reflect={false}
              env="studio"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
