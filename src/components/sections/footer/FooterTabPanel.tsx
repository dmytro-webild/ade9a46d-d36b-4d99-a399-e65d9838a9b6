import SiteLogo from "@/components/SiteLogo";
import { Link as RouterLink } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { label: string; href?: string; onClick?: () => void };

type FooterTabPanelProps = {
  titleHeavy?: string;
  brand?: string;
  logoSrc?: string;
  titleSerif?: string;
  imageSrc?: string;
  imageAlt?: string;
  pagesTitle?: string;
  pages?: FooterLink[];
  socialsTitle?: string;
  socials?: FooterLink[];
  buttonText?: string;
  buttonHref?: string;
  email?: string;
  copyright?: string;
  legal?: FooterLink[];
  signaturePath?: string;
  ariaLabel?: string;
  className?: string;
};

const SIGNATURE =
  "M8 86 C 30 40 52 8 46 30 S 30 96 44 88 S 78 20 92 14 S 70 92 84 86 S 120 40 132 44 S 118 84 132 80 S 168 36 178 40 S 162 82 178 78 S 214 38 226 44 S 212 82 228 76 S 270 46 292 52";

const isInternalRoute = (href?: string) => !!href && href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("//");

const FooterTabPanel = ({
  titleHeavy = "A legacy",
  brand,
  logoSrc,
  titleSerif = "in motion.",
  imageSrc = "https://img.b2bpic.net/free-photo/man-using-notebook_1098-21823.jpg",
  imageAlt = "young professional typing on keyboard",
  pagesTitle = "Pages",
  pages = [{ label: "Home", href: "#" }, { label: "The journey", href: "#" }, { label: "Press", href: "#" }, { label: "Enquiries", href: "#" }],
  socialsTitle = "Follow",
  socials = [],
  buttonText = "Enquire",
  buttonHref = "#contact",
  email,
  copyright,
  legal = [{ label: "Privacy policy", href: "/privacy-policy" }, { label: "Terms", href: "/terms" }],
  signaturePath = SIGNATURE,
  ariaLabel,
  className,
}: FooterTabPanelProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const renderColumnItem = (link: FooterLink) => {
    const cls = "block text-[length:var(--text-h3)] font-[number:var(--heading-weight)] uppercase leading-[1.08] [font-stretch:78%] transition-opacity duration-[var(--dur-fast)] hover:opacity-70";
    if (link.onClick) {
      return (
        <button type="button" onClick={link.onClick} className={cls}>
          {link.label}
        </button>
      );
    }
    if (isInternalRoute(link.href)) {
      return (
        <RouterLink to={link.href!} className={cls}>
          {link.label}
        </RouterLink>
      );
    }
    return (
      <a href={link.href ?? "#"} className={cls}>
        {link.label}
      </a>
    );
  };

  const renderLegalItem = (link: FooterLink) => {
    const cls = "text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-deep-foreground/85 transition-opacity duration-[var(--dur-fast)] hover:opacity-65";
    if (link.onClick) {
      return (
        <button type="button" onClick={link.onClick} className={cls}>
          {link.label}
        </button>
      );
    }
    if (isInternalRoute(link.href)) {
      return (
        <RouterLink to={link.href!} className={cls}>
          {link.label}
        </RouterLink>
      );
    }
    return (
      <a href={link.href ?? "#"} className={cls}>
        {link.label}
      </a>
    );
  };

  const linkList = (title: string, links: FooterLink[], align: string) =>
    links.length > 0 && (
      <nav aria-label={title} className={cn("relative z-10 flex flex-col items-center gap-3 text-center", align)}>
        {title && <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">{title}</p>}
        <ul className="flex flex-col items-center gap-1.5">
          {links.map((link) => (
            <li key={`${link.label}-${link.href ?? "action"}`}>
              {renderColumnItem(link)}
            </li>
          ))}
        </ul>
      </nav>
    );

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={cn("relative bg-secondary px-[0.8125rem] pb-[0.8125rem] pt-[clamp(1rem,3vw,2.5rem)] text-secondary-foreground", className)}>
      <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-deep text-deep-foreground">
        <div aria-hidden="true" className="kit-pattern !absolute isolate">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_100%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_72%)]" />
          <BeamsBackground lines={30} beams={20} className="absolute inset-0 z-10 text-accent opacity-40" />
        </div>
        <div className="relative overflow-hidden pb-[clamp(5rem,9vw,7rem)] text-deep-foreground">
          <div className="relative mx-auto flex w-[var(--container)] flex-col items-center pt-[clamp(3.5rem,8vw,6.5rem)]">
            <div className="flex flex-col items-center">
              {logoSrc ? (
                <div className="mb-[clamp(1.25rem,2.5vw,2rem)] flex flex-col items-center gap-[0.5rem]">
                  <SiteLogo src={logoSrc} alt="" loading="lazy" decoding="async" className="block h-[clamp(3rem,4.75vw,4.25rem)] w-auto object-contain" />
                  {brand && (
                    <p className="text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.16em] text-deep-foreground/85">
                      {brand}
                    </p>
                  )}
                </div>
              ) : (
                brand && <p className="mb-[clamp(1.25rem,2.5vw,2rem)] text-[length:var(--text-label)] font-medium uppercase leading-[1.2] tracking-[var(--label-tracking)] text-deep-foreground/85">{brand}</p>
              )}
              <JetexTitle heavy={titleHeavy} serif={titleSerif} align="center" serifClassName="text-accent" className="text-[length:var(--text-display)]" />
              <svg aria-hidden="true" viewBox="0 0 300 100" className="pointer-events-none mt-[clamp(0.5rem,1.5vw,1rem)] w-[clamp(8rem,16vw,13rem)] text-accent" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <motion.path
                  d={signaturePath}
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.8, ease: kit.ease, delay: 0.3 }}
                />
              </svg>
            </div>

            <div className="relative mt-[clamp(1.5rem,4vw,2.5rem)] grid w-full grid-cols-1 items-end gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] sm:grid-cols-2 lg:grid-cols-[1fr_minmax(0,26rem)_1fr]">
              {linkList(pagesTitle, pages, "lg:mb-[clamp(6rem,12vw,10rem)]")}
              {imageSrc && (
                <ColorBlockReveal
                  src={imageSrc}
                  alt={imageAlt}
                  direction="right"
                  colorClassName="bg-current"
                  contentClassName="object-top"
                  className="z-10 col-span-full row-start-2 mx-auto aspect-[4/5] w-[min(100%,18rem)] [mask-image:radial-gradient(75%_85%_at_50%_45%,black_55%,transparent_100%)] lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:w-full"
                />
              )}
              {linkList(socialsTitle, socials, "lg:col-start-3 lg:row-start-1 lg:mb-[clamp(6rem,12vw,10rem)]")}
            </div>
          </div>

          {buttonText && (
            <div className="absolute inset-x-0 bottom-[clamp(1rem,2.6vw,2rem)] z-20 flex justify-center">
              <a href={buttonHref} className="btn-primary">
                <p className="btn-label">{buttonText}</p>
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9 L9 3 M4 3 H9 V8" />
                </svg>
              </a>
            </div>
          )}
        </div>
        {(email || copyright || legal.length > 0) && (
          <div className="relative flex flex-col items-center justify-between gap-4 border-t border-deep-foreground/15 px-[clamp(1rem,2.5vw,2rem)] py-[clamp(1.25rem,2.5vw,1.75rem)] text-center lg:flex-row lg:text-left">
            <div className="flex flex-col items-center gap-1 lg:items-start">
              {copyright && (
                <p className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-deep-foreground/80">
                  {copyright}
                </p>
              )}
              {email && (
                <a
                  href={`mailto:${email.trim()}`}
                  className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-deep-foreground/85 transition-opacity duration-[var(--dur-fast)] hover:opacity-65"
                >
                  {email}
                </a>
              )}
            </div>
            {legal.length > 0 && (
              <nav aria-label="Legal">
                <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-end">
                  {legal.map((link) => (
                    <li key={`${link.label}-${link.href ?? "action"}`}>
                      {renderLegalItem(link)}
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        )}
      </div>
    </footer>
  );
};

export default FooterTabPanel;
