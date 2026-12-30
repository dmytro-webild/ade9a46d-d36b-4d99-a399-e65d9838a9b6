"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Media from "@/components/kit/Media";
import { expectMedia, mediaReady } from "@/components/kit/mediaGate";
import { loadedTime, seekVideo } from "@/components/kit/seekVideo";
import { videoCors } from "@/components/kit/useVideoInk";
import { FILM_GRAIN, localMediaSrc } from "@/components/kit/mediaSrc";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollScrubVideoProps = {
  src: string;
  fallbackSrc?: string;
  className?: string;
  ariaLabel?: string;
  track?: RefObject<HTMLElement | null>;
  grain?: boolean;
};

const ScrollScrubVideo = ({ src, fallbackSrc, className = "", ariaLabel, track, grain = true }: ScrollScrubVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [, setLoaded] = useState(false);
  const [failedSrc, setFailedSrc] = useState<string>();
  useState(expectMedia);

  const fail = () => {
    console.warn(`ScrollScrubVideo: could not load ${src}`);
    setFailedSrc(src);
    mediaReady();
  };

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const done = () => setLoaded(true);
    if (video.readyState >= 2) done();
    if (video.readyState >= 4) mediaReady();
    if (video.error) {
      setFailedSrc(src);
      mediaReady();
    }
    video.addEventListener("loadeddata", done);
    video.addEventListener("canplaythrough", mediaReady);
    const timer = window.setTimeout(done, 8000);
    return () => {
      video.removeEventListener("loadeddata", done);
      video.removeEventListener("canplaythrough", mediaReady);
      window.clearTimeout(timer);
    };
  }, [src]);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const prime = () => {
      video.play().then(() => video.pause(), () => {});
    };
    video.addEventListener("loadedmetadata", prime);
    if (video.readyState >= 1) prime();
    const host = track?.current;
    if (host) {
      const trigger = ScrollTrigger.create({
        trigger: host,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          if (video.duration) seekVideo(video, video.duration * self.progress);
        },
      });
      return () => {
        trigger.kill();
        video.removeEventListener("loadedmetadata", prime);
      };
    }
    let raf = 0;
    let inView = false;
    let end = video.getBoundingClientRect().bottom + window.scrollY;
    const measure = () => {
      end = video.getBoundingClientRect().bottom + window.scrollY;
    };
    const tick = () => {
      raf = 0;
      if (!inView || !video.duration) return;
      const goal = loadedTime(video, Math.min(1, Math.max(0, end > 0 ? window.scrollY / end : 1)) * video.duration);
      const gap = goal - video.currentTime;
      if (Math.abs(gap) < 0.02) return;
      if (!video.seeking) video.currentTime += gap * 0.15;
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf && inView) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      wake();
    });
    io.observe(video);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", measure);
    video.addEventListener("loadedmetadata", wake);
    video.addEventListener("progress", wake);
    video.addEventListener("suspend", wake);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", wake);
      video.removeEventListener("loadedmetadata", prime);
      video.removeEventListener("loadedmetadata", wake);
      video.removeEventListener("progress", wake);
      video.removeEventListener("suspend", wake);
      cancelAnimationFrame(raf);
    };
  }, [src, track]);

  return (
    <>
      {failedSrc === src ? (
        fallbackSrc ? (
          <Media src={fallbackSrc} alt={ariaLabel ?? ""} aria-hidden={ariaLabel ? undefined : true} className={`size-full object-cover ${className}`} />
        ) : (
          <div role={ariaLabel ? "img" : undefined} aria-label={ariaLabel} aria-hidden={ariaLabel ? undefined : true} className={`size-full bg-black ${className}`} />
        )
      ) : (
        <video
          ref={ref}
          data-scrub-video=""
          src={src}
          crossOrigin={videoCors(src)}
          muted
          playsInline
          preload="auto"
          onError={fail}
          aria-label={ariaLabel}
          aria-hidden={ariaLabel ? undefined : true}
          className={`size-full object-cover ${className}`}
        />
      )}
      {grain && <div aria-hidden="true" style={{ backgroundImage: `url("${localMediaSrc(FILM_GRAIN)}")` }} className="pointer-events-none absolute inset-0 bg-[length:256px_256px] opacity-35" />}
    </>
  );
};

export default ScrollScrubVideo;
