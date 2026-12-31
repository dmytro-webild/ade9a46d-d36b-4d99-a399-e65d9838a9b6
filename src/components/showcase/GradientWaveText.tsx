"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { resolveColor, rgba, type Rgba } from "./resolveColor";

type WaveMode = "reading" | "vertical";

type GradientWaveTextProps = {
  text?: string;
  children?: ReactNode;
  as?: "p" | "h1" | "h2" | "h3";
  waveColor?: string;
  startOpacity?: number;
  start?: string;
  end?: string;
  waveWidth?: number;
  waveDuration?: number;
  scrub?: number;
  className?: string;
};

type GradientWaveGroupProps = {
  children: ReactNode;
  waveColor?: string;
  startOpacity?: number;
  start?: string;
  end?: string;
  waveWidth?: number;
  scrub?: number;
  waveBy?: WaveMode;
  className?: string;
};

type CharEntry = {
  el: HTMLElement;
  base: Rgba;
  dim: Rgba;
  pos: number;
  bucket: number;
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

const smoothstep = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

const mixRgba = (a: Rgba, b: Rgba, t: number): Rgba => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
  Number((a[3] + (b[3] - a[3]) * t).toFixed(3)),
];

const colorAtWave = (entry: CharEntry, wave: Rgba, dist: number): Rgba => {
  if (dist >= 1) return entry.dim;
  if (dist <= -1) return entry.base;
  if (dist > 0) return mixRgba(wave, entry.dim, smoothstep(dist));
  return mixRgba(wave, entry.base, smoothstep(-dist));
};

const applyWave = (entries: CharEntry[], wave: Rgba, progress: number, waveWidth: number) => {
  const width = Math.max(0.06, waveWidth);
  const center = -width + clamp01(progress) * (1 + width * 2);

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const dist = (entry.pos - center) / width;
    const clamped = dist < -1 ? -1 : dist > 1 ? 1 : dist;
    const bucket = Math.round(clamped * 40);
    if (bucket === entry.bucket) continue;
    entry.bucket = bucket;
    entry.el.style.color = rgba(colorAtWave(entry, wave, clamped));
  }
};

const buildEntries = (
  charLists: HTMLElement[][],
  startOpacity: number,
  mode: WaveMode,
): CharEntry[] => {
  const flat: HTMLElement[] = [];
  for (let i = 0; i < charLists.length; i++) {
    const list = charLists[i];
    for (let j = 0; j < list.length; j++) flat.push(list[j]);
  }
  if (flat.length === 0) return [];

  for (let i = 0; i < flat.length; i++) flat[i].style.color = "";

  const cache = new Map<string, { base: Rgba; dim: Rgba }>();
  const resolved = flat.map((el) => {
    const own = getComputedStyle(el).color;
    let pair = cache.get(own);
    if (!pair) {
      const base = resolveColor(el, own);
      const dim: Rgba = [base[0], base[1], base[2], Number((base[3] * startOpacity).toFixed(3))];
      pair = { base, dim };
      cache.set(own, pair);
    }
    return pair;
  });

  let positions: number[];
  if (mode === "vertical" && flat.length > 1) {
    let minY = Infinity;
    let maxY = -Infinity;
    let minX = Infinity;
    let maxX = -Infinity;
    const rects = flat.map((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;
      if (cy < minY) minY = cy;
      if (cy > maxY) maxY = cy;
      if (cx < minX) minX = cx;
      if (cx > maxX) maxX = cx;
      return { cx, cy };
    });
    const spanY = Math.max(1, maxY - minY);
    const spanX = Math.max(1, maxX - minX);
    let minRaw = Infinity;
    let maxRaw = -Infinity;
    const raw = rects.map(({ cx, cy }) => {
      const val = ((cy - minY) / spanY) * 0.86 + ((cx - minX) / spanX) * 0.14;
      if (val < minRaw) minRaw = val;
      if (val > maxRaw) maxRaw = val;
      return val;
    });
    const spanRaw = Math.max(0.0001, maxRaw - minRaw);
    positions = raw.map((val) => (val - minRaw) / spanRaw);
  } else {
    const denom = Math.max(1, flat.length - 1);
    positions = flat.map((_, i) => i / denom);
  }

  return flat.map((el, i) => ({
    el,
    base: resolved[i].base,
    dim: resolved[i].dim,
    pos: positions[i],
    bucket: 999,
  }));
};

const setupWaveScroll = (
  trigger: HTMLElement,
  targets: HTMLElement[],
  options: {
    waveColor: string;
    startOpacity: number;
    start: string;
    end: string;
    waveWidth: number;
    scrub: number;
    waveBy: WaveMode;
  },
) => {
  const { waveColor, startOpacity, start, end, waveWidth, scrub, waveBy } = options;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const ctx = gsap.context(() => {
    const wave = resolveColor(trigger, waveColor);
    const charLists: HTMLElement[][] = targets.map(() => []);
    let entries: CharEntry[] = [];
    const progress = { value: 0 };

    const rebuild = () => {
      entries = buildEntries(charLists, startOpacity, waveBy);
      applyWave(entries, wave, progress.value, waveWidth);
    };

    targets.forEach((target, idx) => {
      SplitText.create(target, {
        type: "words,chars",
        autoSplit: true,
        onSplit(self) {
          charLists[idx] = self.chars as HTMLElement[];
          rebuild();
        },
      });
    });

    gsap.to(progress, {
      value: 1,
      ease: "none",
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub,
        onRefresh: (st) => {
          progress.value = st.progress;
          if (waveBy === "vertical") rebuild();
          else applyWave(entries, wave, progress.value, waveWidth);
        },
      },
      onUpdate: () => {
        applyWave(entries, wave, progress.value, waveWidth);
      },
    });
  }, trigger);

  return () => ctx.revert();
};

export const GradientWaveGroup = ({
  children,
  waveColor = "var(--accent)",
  startOpacity = 0.42,
  start = "top 86%",
  end = "bottom 65%",
  waveWidth = 0.14,
  scrub = 0.12,
  waveBy = "reading",
  className,
}: GradientWaveGroupProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-wave-item]"));
    if (targets.length === 0) return;

    return setupWaveScroll(root, targets, {
      waveColor,
      startOpacity,
      start,
      end,
      waveWidth,
      scrub,
      waveBy,
    });
  }, [waveColor, startOpacity, start, end, waveWidth, scrub, waveBy]);

  return (
    <div ref={rootRef} data-effect-copy className={className}>
      {children}
    </div>
  );
};

const GradientWaveText = ({
  text,
  children,
  as: Tag = "p",
  waveColor = "var(--accent)",
  startOpacity = 0.42,
  start = "top 86%",
  end = "top 38%",
  waveWidth,
  waveDuration,
  scrub = 0.12,
  className,
}: GradientWaveTextProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const resolvedWidth = waveWidth ?? (waveDuration ? Math.max(0.08, clamp01(waveDuration * 0.25)) : 0.18);

  useEffect(() => {
    const el = rootRef.current?.firstElementChild as HTMLElement | null;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    return setupWaveScroll(el, [el], {
      waveColor,
      startOpacity,
      start,
      end,
      waveWidth: resolvedWidth,
      scrub,
      waveBy: "reading",
    });
  }, [text, waveColor, startOpacity, start, end, resolvedWidth, scrub]);

  return (
    <div ref={rootRef} data-effect-copy className="contents">
      <Tag className={className}>{children ?? text}</Tag>
    </div>
  );
};

export default GradientWaveText;
