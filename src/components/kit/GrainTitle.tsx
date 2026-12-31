"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { mountShaderStage } from "./shaderStage";

type GrainTitleProps = {
  titleRef: RefObject<HTMLElement | null>;
  logoRef?: RefObject<HTMLElement | null>;
  text: string;
  canStart?: () => boolean;
};

const VERTEX = `
attribute vec3 seed;
uniform vec2 uView;
uniform vec3 uPointer;
uniform vec2 uWind;
uniform float uTime, uGust, uIntro, uUnit, uSize, uTop, uTall;
varying float vAlpha, vShade, vDown;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}
void main() {
  vec2 p = position.xy;
  vDown = clamp((p.y - uTop) / uTall, 0.0, 1.0);
  float life = fract(uTime * (0.05 + 0.05 * seed.y) + seed.z);
  vec2 gap = p - uPointer.xy;
  float near = exp(-dot(gap, gap) / (52000.0 * uUnit * uUnit)) * uPointer.z * uGust;
  float stirred = min(1.0, near * 1.5) * step(0.68, seed.x);
  float gust = min(1.0, smoothstep(0.45, 0.75, noise(p * 0.005 / uUnit + vec2(-uTime * 0.08, 0.0))) * 0.8 * step(0.86, seed.x) + stirred);
  vec2 away = uWind * life * 260.0 * (0.3 + seed.y) * (1.0 + 0.25 * stirred);
  away.y += sin(p.x * 0.012 / uUnit + life * 5.0 + uTime * 0.3) * 40.0 * life;
  p += away * gust * uUnit;
  vec2 centre = vec2(uView.x * 0.5, uTop + uTall * 0.6);
  float out_ = abs(position.x - centre.x) / (uView.x * 0.5);
  float step_ = clamp((uIntro * 1.75 - out_ * 0.55 - seed.y * 0.2), 0.0, 1.0);
  float arrive = 1.0 - pow(1.0 - step_, 3.0);
  float loose = 1.0 - arrive;
  vec2 from = centre + (seed.xz - 0.5) * vec2(260.0, 200.0) * uUnit;
  float curl = (seed.y - 0.5) * 2.6 * loose;
  vec2 path = (from - p) * loose;
  p += mat2(cos(curl), sin(curl), -sin(curl), cos(curl)) * path;
  p.y += sin(position.x * 0.02 / uUnit + seed.z * 6.0 + uTime * 5.0) * 60.0 * uUnit * loose * arrive;
  float flash = 4.0 * step_ * (1.0 - step_);
  vAlpha = smoothstep(0.0, 0.12, step_) * mix(mix(0.45, 0.95, flash), (0.75 + 0.25 * stirred) * (1.0 - life) * smoothstep(0.0, 0.05, life), gust * smoothstep(0.8, 1.0, step_));
  vShade = 0.55 + 0.55 * seed.y + 0.5 * pow(seed.z, 14.0) + 0.7 * flash + 0.35 * stirred;
  gl_PointSize = uSize * (0.75 + 0.5 * seed.z) * (1.0 + 0.5 * flash + 0.3 * stirred);
  gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);
}`;

const FRAGMENT = `
uniform vec3 uFrom, uTo;
varying float vAlpha, vShade, vDown;
void main() {
  float dot_ = 1.0 - smoothstep(0.32, 0.5, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(mix(uFrom, uTo, smoothstep(0.1, 1.0, vDown)) * vShade, dot_ * vAlpha);
  #include <colorspace_fragment>
}`;

type SampleResult = {
  position: Float32Array;
  seed: Float32Array;
  size: number;
  top: number;
  tall: number;
  grain: number;
  hasLogo: boolean;
};

const loadSvgImage = (svg: SVGSVGElement, width: number, height: number): Promise<HTMLImageElement | null> =>
  new Promise((resolve) => {
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(Math.max(1, Math.round(width))));
    clone.setAttribute("height", String(Math.max(1, Math.round(height))));
    clone.setAttribute("fill", "#ffffff");
    clone.style.filter = "none";
    const serialized = new XMLSerializer().serializeToString(clone);
    const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialized)}`;
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });

const isCanvasReadable = (source: HTMLImageElement, width: number, height: number): boolean => {
  const probe = document.createElement("canvas");
  probe.width = Math.max(1, Math.min(4, Math.round(width)));
  probe.height = Math.max(1, Math.min(4, Math.round(height)));
  const probeCtx = probe.getContext("2d", { willReadFrequently: true });
  if (!probeCtx) return false;
  try {
    probeCtx.drawImage(source, 0, 0, probe.width, probe.height);
    probeCtx.getImageData(0, 0, probe.width, probe.height);
    return true;
  } catch {
    return false;
  }
};

const loadCorsImage = (src: string): Promise<HTMLImageElement | null> =>
  new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img.naturalWidth > 0 ? img : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const resolveReadableImage = async (
  imgEl: HTMLImageElement,
  width: number,
  height: number,
): Promise<HTMLImageElement | null> => {
  if (!imgEl.complete || imgEl.naturalWidth === 0) return null;
  if (isCanvasReadable(imgEl, width, height)) return imgEl;
  const src = imgEl.currentSrc || imgEl.src;
  if (!src || src.startsWith("data:") || src.startsWith("blob:")) return null;
  const corsImg = await loadCorsImage(src);
  if (corsImg && isCanvasReadable(corsImg, width, height)) return corsImg;
  return null;
};

const sampleElements = async (
  host: HTMLElement,
  title: HTMLElement,
  logoHost?: HTMLElement | null,
): Promise<SampleResult | null> => {
  const width = host.clientWidth;
  const height = host.clientHeight;
  if (!width || !height || !title.textContent?.trim()) return null;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;

  const size = parseFloat(getComputedStyle(title).fontSize);
  const base = host.getBoundingClientRect();
  const range = document.createRange();
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  let first = Infinity;
  let last = -Infinity;

  context.fillStyle = "#ffffff";
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? "";
    if (!text.trim() || !node.parentElement) continue;
    const style = getComputedStyle(node.parentElement);
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const metrics = context.measureText("x");
    const ascent = metrics.fontBoundingBoxAscent;
    const gap = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
    let offset = 0;
    for (const letter of text) {
      range.setStart(node, offset);
      range.setEnd(node, (offset += letter.length));
      if (!letter.trim()) continue;
      const at = range.getBoundingClientRect();
      if (!at.width && !at.height) continue;
      const baseline = at.top - base.top + (at.height - gap) / 2 + ascent;
      first = Math.min(first, baseline - size * 0.73);
      last = Math.max(last, baseline);
      const measuredWidth = context.measureText(letter).width;
      const scaleX = measuredWidth > 0 && at.width > 0 ? Math.min(1.4, Math.max(0.5, at.width / measuredWidth)) : 1;
      context.save();
      context.translate(at.left - base.left, baseline);
      context.scale(scaleX, 1);
      context.fillText(letter, 0, 0);
      context.restore();
    }
  }

  let hasLogo = false;
  if (logoHost) {
    const svg = logoHost instanceof SVGSVGElement ? logoHost : logoHost.querySelector("svg");
    if (svg) {
      const rect = svg.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const img = await loadSvgImage(svg, rect.width, rect.height);
        if (img) {
          const top = rect.top - base.top;
          first = Math.min(first, top);
          last = Math.max(last, top + rect.height);
          context.drawImage(img, rect.left - base.left, top, rect.width, rect.height);
          hasLogo = true;
        }
      }
    } else {
      const imgEl = logoHost instanceof HTMLImageElement ? logoHost : logoHost.querySelector("img");
      if (imgEl) {
        const rect = imgEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const readable = await resolveReadableImage(imgEl, rect.width, rect.height);
          if (readable) {
            const top = rect.top - base.top;
            first = Math.min(first, top);
            last = Math.max(last, top + rect.height);
            context.drawImage(readable, rect.left - base.left, top, rect.width, rect.height);
            hasLogo = true;
          }
        }
      }
    }
  }

  if (!Number.isFinite(first)) return null;
  const { data } = context.getImageData(0, 0, width, height);
  const ink: number[] = [];
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) ink.push((i - 3) / 4);
  if (!ink.length) return null;

  const count = Math.min(150000, Math.round(ink.length * 1.2));
  const position = new Float32Array(count * 3);
  const seed = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const at = ink[Math.floor(Math.random() * ink.length)];
    position[i * 3] = (at % width) + Math.random();
    position[i * 3 + 1] = Math.floor(at / width) + Math.random();
    for (let k = 0; k < 3; k += 1) seed[i * 3 + k] = Math.random();
  }
  return {
    position,
    seed,
    size,
    top: first,
    tall: Math.max(1, last - first),
    grain: Math.max(1.3, Math.sqrt(ink.length / count) * 1.4),
    hasLogo,
  };
};

const toThreeColor = (css: string, fallback: string) => {
  const match = css.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (match) {
    return new THREE.Color(
      Number(match[1]) / 255,
      Number(match[2]) / 255,
      Number(match[3]) / 255,
    );
  }
  try {
    return new THREE.Color(css || fallback);
  } catch {
    return new THREE.Color(fallback);
  }
};

const HIDDEN = "linear-gradient(transparent, transparent)";
const always = () => true;

const GrainTitle = ({ titleRef, logoRef, text, canStart = always }: GrainTitleProps) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const title = titleRef.current;
    const getLogo = () => logoRef?.current ?? null;
    if (!host || !title) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    title.style.maskImage = HIDDEN;
    const initialLogo = getLogo();
    if (initialLogo) initialLogo.style.maskImage = HIDDEN;

    const style = getComputedStyle(title);
    const computedColor = style.color || style.getPropertyValue("--foreground").trim() || "white";
    const baseColor = toThreeColor(computedColor, "#ffffff");
    const accentTint = toThreeColor(style.getPropertyValue("--muted-foreground").trim(), "#a7abb0");
    const bottomColor = baseColor.clone().lerp(accentTint, 0.35);

    const geometry = new THREE.BufferGeometry();
    const uniforms = {
      uView: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector3() },
      uWind: { value: new THREE.Vector2(1, -0.3) },
      uGust: { value: 0 },
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uUnit: { value: 1 },
      uSize: { value: 2 },
      uTop: { value: 0 },
      uTall: { value: 1 },
      uFrom: { value: baseColor },
      uTo: { value: bottomColor },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    let dead = false;
    let grain = 2;
    let ready = false;
    let hasLogo = false;
    let timer = 0;
    let stop: (() => void) | null = null;
    let buildToken = 0;

    const clearMasks = () => {
      title.style.maskImage = "";
      const logo = getLogo();
      if (logo) logo.style.maskImage = "";
    };

    const build = async () => {
      const token = ++buildToken;
      const logo = getLogo();
      let sample: SampleResult | null = null;
      try {
        sample = await sampleElements(host, title, logo);
      } catch {
        sample = null;
      }
      if (dead || token !== buildToken || !sample) return;
      geometry.setAttribute("position", new THREE.BufferAttribute(sample.position, 3));
      geometry.setAttribute("seed", new THREE.BufferAttribute(sample.seed, 3));
      geometry.setDrawRange(0, sample.position.length / 3);
      uniforms.uUnit.value = sample.size / 200;
      uniforms.uTop.value = sample.top;
      uniforms.uTall.value = sample.tall;
      grain = sample.grain;
      hasLogo = sample.hasLogo;
      ready = true;
      if (logo && (!hasLogo || uniforms.uIntro.value >= 1)) {
        logo.style.maskImage = "";
      }
    };

    const scheduleBuild = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        void build();
      }, 120);
    };

    const sizes = new ResizeObserver(scheduleBuild);

    const logoMutations = new MutationObserver(scheduleBuild);
    const onLogoAssetEvent = (event: Event) => {
      if (event.target instanceof HTMLImageElement || event.target instanceof SVGElement) {
        scheduleBuild();
      }
    };

    if (initialLogo) {
      logoMutations.observe(initialLogo, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["src", "srcset"],
      });
      initialLogo.addEventListener("load", onLogoAssetEvent, true);
      initialLogo.addEventListener("error", onLogoAssetEvent, true);
    }

    const font = Promise.all([
      document.fonts.load(`${style.fontWeight} 100px ${style.fontFamily}`, text),
      document.fonts.ready,
    ]).catch(() => []);

    Promise.race([font, new Promise((done) => window.setTimeout(done, 2500))]).then(async () => {
      if (dead) return;
      try {
        await build();
        if (dead) return;
        const last = { x: 0, y: 0 };
        stop = mountShaderStage(
          host,
          new THREE.Points(geometry, material),
          2,
          ({ time, delta, width, height, ratio, pointer }) => {
            uniforms.uView.value.set(width, height);
            uniforms.uPointer.value.set(pointer.x, pointer.y, pointer.on);
            const dx = pointer.x - last.x;
            const dy = pointer.y - last.y;
            Object.assign(last, { x: pointer.x, y: pointer.y });
            const moved = Math.hypot(dx, dy);
            const speed = pointer.on > 0.05 ? Math.min(1, moved / Math.max(delta, 0.004) / 500) : 0;
            uniforms.uGust.value += (speed - uniforms.uGust.value) * (1 - Math.exp(-delta * (speed > uniforms.uGust.value ? 4 : 0.9)));
            const steer = 1 - Math.exp(-delta * (speed > 0.05 ? 2.4 * speed : 0.25));
            const wind = uniforms.uWind.value;
            wind.x += ((speed > 0.05 ? dx / moved : 1) - wind.x) * steer;
            wind.y += ((speed > 0.05 ? dy / moved : -0.3) - wind.y) * steer;
            uniforms.uTime.value = time;
            uniforms.uSize.value = grain * ratio;
            if (!ready || uniforms.uIntro.value >= 1 || (time < 12 && !canStart())) return;
            uniforms.uIntro.value = Math.min(1, uniforms.uIntro.value + delta / 1.5);
            const open = (uniforms.uIntro.value * 1.75 - 0.5) * 100;
            const mask =
              uniforms.uIntro.value >= 1
                ? ""
                : `linear-gradient(90deg, transparent ${50 - open / 1.1}%, black ${50 - open / 1.1 + 14}%, black ${50 + open / 1.1 - 14}%, transparent ${50 + open / 1.1}%)`;
            const nextMask = open > 15 ? mask : HIDDEN;
            title.style.maskImage = nextMask;
            const logo = getLogo();
            if (logo) logo.style.maskImage = hasLogo ? nextMask : "";
          },
        );
        if (stop) {
          sizes.observe(host);
          const logo = getLogo();
          if (logo) sizes.observe(logo);
        }
      } finally {
        if (!stop || !ready) clearMasks();
      }
    });

    return () => {
      dead = true;
      clearMasks();
      window.clearTimeout(timer);
      sizes.disconnect();
      logoMutations.disconnect();
      if (initialLogo) {
        initialLogo.removeEventListener("load", onLogoAssetEvent, true);
        initialLogo.removeEventListener("error", onLogoAssetEvent, true);
      }
      stop?.();
      geometry.dispose();
      material.dispose();
    };
  }, [titleRef, logoRef, text, canStart]);

  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
};

export default GrainTitle;
