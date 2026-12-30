"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SiteLogo from "@/components/SiteLogo";
import { scrubVideoReady } from "@/components/kit/scrubVideoReady";
import { useWebildHold } from "@/components/kit/webildReady";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type NameWipeLoaderProps = {
  name: string;
  logoSrc?: string;
  onComplete?: () => void;
  className?: string;
};

const EASE = CustomEase.create("name-wipe", "0.625, 0.05, 0, 1");

const NameWipeLoader = ({ name, logoSrc, onComplete, className }: NameWipeLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);
  useWebildHold(undefined, !done);

  useEffect(() => {
    doneRef.current = onComplete;
  });

  useGSAP(
    (_, contextSafe) => {
      let cancelled = false;
      let exitTl: gsap.core.Timeline | null = null;
      let holdTimer = 0;

      const finish = () => {
        if (cancelled) return;
        setDone(true);
        doneRef.current?.();
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }

      const ready = document.querySelector("video[data-scrub-video]")
        ? scrubVideoReady()
        : Promise.resolve();

      const runExit = contextSafe
        ? contextSafe(() => {
            if (cancelled) return;
            exitTl = gsap
              .timeline({ defaults: { ease: EASE }, onComplete: finish })
              .set("[data-cover]", { autoAlpha: 0 });

            if (logoSrc) {
              exitTl.to("[data-logo]", { yPercent: -140, duration: 0.65 }, 0);
            }

            exitTl
              .to("[data-name]", { yPercent: -110, duration: 0.7 }, logoSrc ? 0.06 : 0)
              .to("[data-panel]", { yPercent: -100, duration: 1 }, "<0.15");
          })
        : () => {
            if (cancelled) return;
            finish();
          };

      const enterTl = gsap
        .timeline({
          delay: 0.3,
          defaults: { ease: EASE },
          onComplete: () => {
            holdTimer = window.setTimeout(() => {
              ready.then(runExit);
            }, 500);
          },
        })
        .fromTo("[data-panel]", { yPercent: 100 }, { yPercent: 0, duration: 0.8 }, 0);

      if (logoSrc) {
        enterTl.fromTo("[data-logo]", { yPercent: 140 }, { yPercent: 0, duration: 0.75 }, 0.38);
      }

      enterTl.fromTo("[data-name]", { yPercent: 110 }, { yPercent: 0, duration: 0.8 }, logoSrc ? 0.48 : 0.45);

      return () => {
        cancelled = true;
        window.clearTimeout(holdTimer);
        enterTl.kill();
        exitTl?.kill();
      };
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div
      ref={ref}
      role="status"
      aria-label={name ? `${name} — loading` : "Loading"}
      className={cn("pointer-events-none fixed inset-0 z-[100000] overflow-clip", className)}
    >
      <div data-cover className="absolute inset-0 bg-background" />
      <div
        data-panel
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(1.25rem,3vw,2.5rem)] bg-primary px-[var(--gutter)] text-primary-foreground"
      >
        {logoSrc && (
          <div className="overflow-hidden p-3">
            <div data-logo className="flex items-center justify-center will-change-transform">
              <SiteLogo
                src={logoSrc}
                alt=""
                aria-hidden="true"
                decoding="async"
                className="h-[clamp(4rem,10vw,7.5rem)] w-auto shrink-0 object-center"
              />
            </div>
          </div>
        )}
        <div className="overflow-hidden">
          <p
            data-name
            className="font-[family-name:var(--font-heading)] max-w-[15ch] text-balance pb-[0.12em] text-center text-[clamp(2.5rem,8.5vw,8rem)] font-[number:var(--heading-weight)] uppercase leading-[0.88] tracking-[var(--heading-tracking)] [font-stretch:78%] will-change-transform"
          >
            {name}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NameWipeLoader;
