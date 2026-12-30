"use client";

import { useEffect, type RefObject } from "react";

export const videoCors = (src?: string | null) =>
  !!src && ((src.startsWith("/") && !src.startsWith("//")) || src.startsWith("https://storage.googleapis.com/")) ? "anonymous" : undefined;

const readAlpha = (el: HTMLElement) => {
  const m = getComputedStyle(el).color.match(/[\d.]+/g);
  return m && m.length >= 4 ? Number(m[3]) : 1;
};

export const useVideoInk = (rootRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const root = rootRef.current;
    if (!root?.querySelector("video")) return;
    root.querySelectorAll<HTMLElement>("[data-hero-ink]").forEach((el) => {
      el.style.color = `rgb(255 255 255 / ${readAlpha(el)})`;
    });
  }, [rootRef]);
};
