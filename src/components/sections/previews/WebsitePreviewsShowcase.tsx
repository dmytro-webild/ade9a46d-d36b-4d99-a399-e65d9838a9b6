import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ArrowUpRight, Monitor, Smartphone, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";
import JetexTitle from "@/components/kit/JetexTitle";
import Media from "@/components/kit/Media";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PreviewSiteItem = {
  id: string;
  title: string;
  category: string;
  tierLabel: string;
  description: string;
  mockHandle: string;
  imageSrc: string;
  imageAlt: string;
  accentColor: string;
  bgTone: string;
  inkTone: string;
  mutedTone: string;
  cardTone: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubtext: string;
  heroCta: string;
  navLinks: string[];
  highlights: { title: string; detail: string }[];
  sectionTitle: string;
  ctaLine: string;
};

export type WebsitePreviewsShowcaseProps = {
  eyebrow?: string;
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  items: PreviewSiteItem[];
  curve?: number;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("preview-spatial-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const WebsitePreviewModal = ({
  item,
  onClose,
}: {
  item: PreviewSiteItem | null;
  onClose: () => void;
}) => {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    if (!item) return;
    setViewport("desktop");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  const handleRequestSimilar = () => {
    onClose();
    window.setTimeout(() => {
      const target = document.getElementById("contact-visit-slab");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }, 180);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} website preview`}
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md md:p-6"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92svh] w-full max-w-6xl flex-col overflow-hidden rounded-[var(--radius-card)] border border-foreground/15 bg-popover shadow-[0_2rem_6rem_-1rem_rgba(0,0,0,0.9),0_0_0_1px_color-mix(in_srgb,var(--accent)_22%,transparent)]"
          >
            {/* Modal top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/12 bg-card/85 px-4 py-3 md:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
                  <span className="size-2.5 rounded-full bg-foreground/20" />
                  <span className="size-2.5 rounded-full bg-foreground/20" />
                  <span className="size-2.5 rounded-full bg-accent/80" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-serif text-[length:var(--text-body-lg)] leading-tight text-foreground">
                    {item.title}
                  </p>
                  <p className="truncate text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {item.tierLabel} · {item.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  role="group"
                  aria-label="Preview screen size"
                  className="hidden items-center rounded-[var(--radius-button)] border border-foreground/12 bg-background p-0.5 sm:flex"
                >
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    aria-pressed={viewport === "desktop"}
                    className={cn(
                      "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[calc(var(--radius-button)-2px)] px-2.5 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] transition-colors",
                      viewport === "desktop"
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Monitor className="size-3.5" aria-hidden="true" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    aria-pressed={viewport === "mobile"}
                    className={cn(
                      "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[calc(var(--radius-button)-2px)] px-2.5 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] transition-colors",
                      viewport === "mobile"
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Smartphone className="size-3.5" aria-hidden="true" />
                    Mobile
                  </button>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--radius-button)] border border-foreground/15 bg-background text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Simulated website viewport */}
            <div className="flex min-h-0 flex-1 items-start justify-center overflow-y-auto bg-background/90 p-3 md:p-6">
              <div
                className={cn(
                  "mx-auto w-full overflow-hidden rounded-[var(--radius-image)] border border-foreground/12 shadow-[0_1.5rem_4rem_-1rem_rgba(0,0,0,0.75)] transition-[max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  viewport === "mobile" ? "max-w-[390px]" : "max-w-full",
                )}
                style={{ backgroundColor: item.bgTone, color: item.inkTone }}
              >
                {/* Simulated address bar */}
                <div
                  className="flex items-center justify-between gap-3 border-b px-4 py-2 text-[0.6875rem]"
                  style={{ borderColor: `color-mix(in srgb, ${item.inkTone} 14%, transparent)` }}
                >
                  <span className="font-semibold tracking-wide opacity-80">{item.title}</span>
                  <span
                    className="truncate rounded-full px-2.5 py-0.5 font-mono text-[0.625rem] opacity-70"
                    style={{ backgroundColor: `color-mix(in srgb, ${item.inkTone} 8%, transparent)` }}
                  >
                    {item.mockHandle}
                  </span>
                </div>

                {/* Mock site navbar */}
                <div
                  className="flex items-center justify-between gap-4 px-5 py-4 md:px-8"
                  style={{ borderBottom: `1px solid color-mix(in srgb, ${item.inkTone} 10%, transparent)` }}
                >
                  <span className="font-sans text-sm font-extrabold uppercase tracking-tight">
                    {item.title}
                  </span>
                  {viewport === "desktop" && (
                    <div className="hidden items-center gap-5 text-xs font-medium opacity-75 md:flex">
                      {item.navLinks.map((link) => (
                        <span key={link}>{link}</span>
                      ))}
                    </div>
                  )}
                  <span
                    className="rounded-full px-3.5 py-1.5 text-[0.6875rem] font-bold uppercase tracking-wide"
                    style={{ backgroundColor: item.accentColor, color: item.bgTone }}
                  >
                    {item.heroCta}
                  </span>
                </div>

                {/* Mock site hero */}
                <div
                  className={cn(
                    "grid gap-6 px-5 py-7 md:px-8 md:py-10",
                    viewport === "desktop" ? "md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center" : "grid-cols-1",
                  )}
                >
                  <div className="flex flex-col gap-4">
                    <span
                      className="w-fit rounded-full px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${item.accentColor} 18%, transparent)`,
                        color: item.accentColor,
                      }}
                    >
                      {item.heroEyebrow}
                    </span>
                    <h4
                      className={cn(
                        "font-sans font-extrabold uppercase leading-[0.95] tracking-tight text-balance",
                        viewport === "mobile" ? "text-3xl" : "text-3xl md:text-5xl",
                      )}
                      style={{ color: item.inkTone }}
                    >
                      {item.heroHeadline}
                    </h4>
                    <p
                      className="max-w-md text-sm leading-relaxed md:text-[0.95rem]"
                      style={{ color: item.mutedTone }}
                    >
                      {item.heroSubtext}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] px-4 py-2.5 text-xs font-bold uppercase tracking-wide"
                        style={{ backgroundColor: item.accentColor, color: item.bgTone }}
                      >
                        {item.heroCta}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                      <span
                        className="rounded-[var(--radius-button)] border px-4 py-2.5 text-xs font-semibold uppercase tracking-wide"
                        style={{
                          borderColor: `color-mix(in srgb, ${item.inkTone} 22%, transparent)`,
                          color: item.inkTone,
                        }}
                      >
                        Learn more
                      </span>
                    </div>
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)]">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="size-full object-cover"
                    />
                  </div>
                </div>

                {/* Mock site highlights grid */}
                <div
                  className="px-5 py-7 md:px-8"
                  style={{ borderTop: `1px solid color-mix(in srgb, ${item.inkTone} 10%, transparent)` }}
                >
                  <p
                    className="mb-4 font-serif text-xl italic md:text-2xl"
                    style={{ color: item.inkTone }}
                  >
                    {item.sectionTitle}
                  </p>
                  <div
                    className={cn(
                      "grid gap-3",
                      viewport === "desktop" ? "md:grid-cols-3" : "grid-cols-1",
                    )}
                  >
                    {item.highlights.map((hl, idx) => (
                      <div
                        key={hl.title}
                        className="flex flex-col gap-1.5 rounded-[var(--radius-image)] p-4"
                        style={{
                          backgroundColor: item.cardTone,
                          border: `1px solid color-mix(in srgb, ${item.inkTone} 10%, transparent)`,
                        }}
                      >
                        <span
                          className="font-mono text-[0.6875rem] font-semibold"
                          style={{ color: item.accentColor }}
                        >
                          0{idx + 1}
                        </span>
                        <p className="font-sans text-sm font-bold uppercase tracking-tight">
                          {hl.title}
                        </p>
                        <p className="text-xs leading-relaxed" style={{ color: item.mutedTone }}>
                          {hl.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mock site bottom banner */}
                <div
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-8"
                  style={{ backgroundColor: item.accentColor, color: item.bgTone }}
                >
                  <p className="font-serif text-lg italic leading-snug md:text-xl">
                    {item.ctaLine}
                  </p>
                  <span
                    className="rounded-[var(--radius-button)] px-4 py-2 text-xs font-extrabold uppercase tracking-wide"
                    style={{ backgroundColor: item.bgTone, color: item.inkTone }}
                  >
                    Get started
                  </span>
                </div>
              </div>
            </div>

            {/* Modal footer bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-foreground/12 bg-card/90 px-4 py-3.5 md:px-6">
              <p className="text-[length:var(--text-small)] text-muted-foreground">
                Sample concept preview — customized for your brand, copy, and goals.
              </p>
              <button
                type="button"
                onClick={handleRequestSimilar}
                className="btn-primary inline-flex items-center gap-2"
              >
                Request a similar site
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const WebsitePreviewsShowcase = ({
  eyebrow = "Concept previews",
  heavyTitle = "Example",
  serifTitle = "websites",
  description = "Sample builds showing the speed, layout, and polish we can craft for your brand. Drag the 3D showcase to explore or inspect any concept on desktop and mobile.",
  items,
  curve = 30,
  ariaLabel = "Example website previews",
  className,
}: WebsitePreviewsShowcaseProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<PreviewSiteItem | null>(null);
  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let movedDistance = 0;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0 };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step =
        ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.45 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        const absOffset = Math.abs(offset);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(absOffset * 10));
        const isFront = absOffset < 0.45;
        el.dataset.front = isFront ? "true" : "false";
        if (isFront) {
          el.removeAttribute("aria-hidden");
        } else {
          el.setAttribute("aria-hidden", "true");
        }
        const inspectBtn = el.querySelector<HTMLButtonElement>("[data-preview-inspect]");
        if (inspectBtn) {
          inspectBtn.tabIndex = isFront ? 0 : -1;
        }
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 0.95);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 0.95);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      if ((event.target as HTMLElement)?.closest("button")) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      movedDistance = 0;
      stage.dataset.dragging = "true";
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      movedDistance = Math.max(movedDistance, Math.abs(event.clientX - drag.x));
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };
    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      if (movedDistance < 8) {
        tweenTo(Math.round(state.pos), 0.55);
        return;
      }
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const resize = new ResizeObserver(() => {
      measure();
      render();
    });

    measure();
    render();
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      gsap.killTweensOf(state);
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve]);

  const activeItem = items[active];

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative isolate overflow-x-clip bg-background py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      {/* Subtle 2D light beams background (no extra WebGL context) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_80%,transparent_100%)]"
      >
        <BeamsBackground lines={34} beams={30} className="absolute inset-0 opacity-28" />
      </div>

      {/* Section header */}
      <div className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex w-[var(--container)] flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-4">
          {eyebrow && (
            <p className="flex items-center gap-2.5 text-[length:var(--text-label)] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-accent">
              <span
                aria-hidden="true"
                className="inline-block size-[0.42rem] rounded-full bg-accent shadow-[0_0_0.65rem_var(--accent)]"
              />
              {eyebrow}
            </p>
          )}
          <JetexTitle
            heavy={heavyTitle}
            serif={serifTitle}
            serifClassName="text-accent"
            className="text-[length:var(--text-h1)]"
          />
        </div>
        {description && (
          <p className="max-w-[28rem] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {/* Full-bleed 3D curved arc showcase */}
      <div
        ref={bleedRef}
        className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none"
      >
        <div
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="flex w-full flex-col items-center gap-[clamp(1.75rem,4svh,2.75rem)] overflow-x-clip py-2"
        >
          <div
            ref={stageRef}
            data-dragging="false"
            className="grid w-full cursor-grab touch-pan-y select-none place-items-center py-6 [perspective:120em] data-[dragging=true]:cursor-grabbing"
          >
            {cards.map((item, i) => {
              return (
                <div
                  key={`${item.id}-${i}`}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="group/preview flex w-[18.5rem] flex-col overflow-hidden rounded-[var(--radius-card)] border border-foreground/15 bg-card text-card-foreground shadow-[0_1.75rem_4rem_-1.25rem_rgba(0,0,0,0.88)] will-change-transform [grid-area:1/1] data-[front=true]:border-accent/55 data-[front=true]:shadow-[0_2rem_4.5rem_-1.25rem_color-mix(in_srgb,var(--accent)_28%,rgba(0,0,0,0.92)),inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_35%,transparent)] md:w-[25rem]"
                >
                  {/* Simulated browser chrome bar */}
                  <div className="flex items-center justify-between gap-2 border-b border-foreground/10 bg-deep/90 px-3.5 py-2.5">
                    <div aria-hidden="true" className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-foreground/20" />
                      <span className="size-2 rounded-full bg-foreground/20" />
                      <span className="size-2 rounded-full bg-accent/80" />
                    </div>
                    <span className="truncate font-mono text-[0.625rem] uppercase tracking-[0.06em] text-muted-foreground">
                      {item.mockHandle}
                    </span>
                    <span className="shrink-0 rounded-full bg-accent/15 px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-wider text-accent">
                      Sample
                    </span>
                  </div>

                  {/* Preview visual */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      draggable={false}
                      loading={i < total ? "eager" : "lazy"}
                      decoding="async"
                      className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/preview:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                      {item.tierLabel}
                    </span>
                  </div>

                  {/* Card details */}
                  <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
                    <div className="flex flex-col gap-1">
                      <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
                        {item.category}
                      </p>
                      <h3 className="truncate font-sans text-[length:var(--text-h3)] leading-[1.05] text-foreground">
                        {item.title}
                      </h3>
                      <p className="line-clamp-2 text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-foreground/10 pt-3">
                      <button
                        type="button"
                        data-preview-inspect
                        tabIndex={i === 0 ? 0 : -1}
                        onClick={() => {
                          goToRef.current(i % total);
                          setSelected(item);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] text-foreground transition-colors hover:text-accent"
                      >
                        Inspect preview
                        <ArrowUpRight className="size-3.5 text-accent" aria-hidden="true" />
                      </button>
                      <span className="font-serif text-sm italic text-muted-foreground">
                        0{(i % total) + 1}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="mx-auto flex w-[var(--container)] flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => goRef.current(-1)}
                className="btn-secondary min-h-[2.5rem] px-4 text-[length:var(--text-label)]"
              >
                Prev
              </button>
              <div className="flex items-center gap-2 px-1">
                {items.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show ${item.title}`}
                    aria-current={i === active ? true : undefined}
                    onClick={() => goToRef.current(i)}
                    className={cn(
                      "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                      i === active ? "w-6 bg-accent" : "w-1.5 bg-foreground/25 hover:bg-foreground/50",
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => goRef.current(1)}
                className="btn-primary min-h-[2.5rem] px-4 text-[length:var(--text-label)]"
              >
                Next
              </button>
            </div>

            {activeItem && (
              <div className="flex items-center gap-3">
                <p className="hidden text-[length:var(--text-small)] text-muted-foreground lg:block">
                  Viewing: <span className="font-medium text-foreground">{activeItem.title}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(activeItem)}
                  className="btn-secondary min-h-[2.5rem] inline-flex items-center gap-2"
                >
                  Open full preview
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive preview modal */}
      <WebsitePreviewModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default WebsitePreviewsShowcase;
