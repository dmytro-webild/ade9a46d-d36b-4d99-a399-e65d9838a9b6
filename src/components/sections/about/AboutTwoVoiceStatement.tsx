import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutTwoVoiceStatementProps = {
  monogram?: string;
  label?: string;
  text?: string;
  serifWords?: string[];
  ariaLabel?: string;
  className?: string;
};

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const AboutTwoVoiceStatement = ({
  monogram = "AV",
  label = "Founder's promise",
  text = "Every traveller who flies with us is a guest, not a passenger.",
  serifWords = ["guest", "passenger"],
  ariaLabel,
  className,
}: AboutTwoVoiceStatementProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const marks = serifWords.map(clean);

  return (
    <section aria-label={ariaLabel ?? label ?? "About"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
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
        <ColorBlockReveal
          flow
          direction="right"
          colorClassName="bg-current"
          delay={0.12}
          className="w-fit max-w-full"
          contentClassName="block pb-[0.08em]"
        >
          <h2 className="max-w-[18ch] text-center text-[length:var(--text-display)] leading-[0.92] [overflow-wrap:anywhere]">
            {text.split(" ").map((word, i, words) => {
              const serif = marks.includes(clean(word));
              return (
                <Fragment key={`${word}-${i}`}>
                  {serif ? (
                    <span className="font-serif font-normal tracking-[-0.01em] text-accent [font-stretch:100%]">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                  {i < words.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </h2>
        </ColorBlockReveal>
      </div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
