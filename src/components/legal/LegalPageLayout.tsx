import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import JetexTitle from "@/components/kit/JetexTitle";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";

export type LegalSectionItem = {
  id: string;
  heading: string;
  content: ReactNode;
};

type LegalPageLayoutProps = {
  eyebrow?: string;
  titleHeavy: string;
  titleSerif: string;
  summary: string;
  lastUpdated?: string;
  sections: LegalSectionItem[];
  currentPath: string;
};

const LEGAL_PAGES = [
  { path: "/privacy-policy", label: "Privacy Policy" },
  { path: "/terms", label: "Terms & Conditions" },
  { path: "/cookie-policy", label: "Cookie Policy" },
  { path: "/refund-policy", label: "Refund Policy" },
  { path: "/legal-notice", label: "Legal Notice & Credits" },
];

export default function LegalPageLayout({
  eyebrow = "Legal & compliance",
  titleHeavy,
  titleSerif,
  summary,
  lastUpdated = "December 30, 2026",
  sections,
  currentPath,
}: LegalPageLayoutProps) {
  return (
    <div className="relative bg-background text-foreground">
      <ContourLinesBackground className="text-foreground/8" />

      <article className="relative mx-auto w-[var(--container)] pb-[var(--section-space)] pt-[clamp(6.5rem,11vw,9rem)]">
        <header className="flex flex-col gap-6 border-b border-border pb-[clamp(2rem,4vw,3.5rem)]">
          <Link
            to="/"
            className="btn-link w-fit text-[length:var(--text-label)] tracking-[var(--label-tracking)]"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <div className="flex flex-col gap-4">
            <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
              {eyebrow}
            </p>
            <JetexTitle
              as="h1"
              heavy={titleHeavy}
              serif={titleSerif}
              serifClassName="text-accent"
              className="text-[length:var(--text-display)] leading-[0.9]"
            />
          </div>

          <p className="max-w-[62ch] text-pretty text-[length:var(--text-body-lg)] leading-[1.55] text-foreground/85">
            {summary}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            <span>Last updated: {lastUpdated}</span>
            <span>Galactic Web Development · Gradie Luhuta</span>
            <a
              href="mailto:galacticwebdevelopment@gmail.com"
              className="underline underline-offset-4 transition-colors hover:text-foreground"
            >
              galacticwebdevelopment@gmail.com
            </a>
          </div>
        </header>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:items-start">
          <aside className="flex flex-col gap-8 lg:sticky lg:top-24">
            <nav aria-label="On this page" className="flex flex-col gap-3">
              <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                On this page
              </p>
              <ol className="flex flex-col gap-1.5 border-l border-border pl-4">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-baseline gap-2 py-0.5 text-[length:var(--text-small)] leading-[1.4] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span aria-hidden="true" className="font-serif italic text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <nav aria-label="Legal documents" className="flex flex-col gap-3 border-t border-border pt-6">
              <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                All policies
              </p>
              <ul className="flex flex-col gap-2">
                {LEGAL_PAGES.map((page) => {
                  const active = page.path === currentPath;
                  return (
                    <li key={page.path}>
                      <Link
                        to={page.path}
                        aria-current={active ? "page" : undefined}
                        className={
                          active
                            ? "text-[length:var(--text-small)] font-semibold text-accent underline underline-offset-4"
                            : "text-[length:var(--text-small)] text-foreground/80 transition-colors hover:text-foreground hover:underline hover:underline-offset-4"
                        }
                      >
                        {page.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <div className="flex min-w-0 max-w-[68ch] flex-col gap-[clamp(2.25rem,4vw,3.5rem)]">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-24 flex flex-col gap-4 border-b border-border/70 pb-[clamp(2rem,3.5vw,3rem)] last:border-b-0 last:pb-0"
              >
                <div className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="font-serif text-[length:var(--text-h3)] italic leading-none text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2
                    id={`${section.id}-heading`}
                    className="text-[length:var(--text-h3)] leading-[1.05] text-foreground"
                  >
                    {section.heading}
                  </h2>
                </div>
                <div className="flex flex-col gap-3.5 text-pretty text-[length:var(--text-body)] leading-[1.68] text-foreground/85 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-accent [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 [&_ul]:list-disc [&_ol]:flex [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:pl-5 [&_ol]:list-decimal">
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
