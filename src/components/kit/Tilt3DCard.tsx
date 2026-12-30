import { useRef, type CSSProperties, type ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Tilt3DCardProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  glare?: boolean;
  style?: CSSProperties;
};

const Tilt3DCard = ({
  children,
  className,
  innerClassName,
  maxTilt = 6,
  glare = true,
  style,
}: Tilt3DCardProps) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  const canTilt = () => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  };

  const applyTilt = (rx: number, ry: number, gx: number, gy: number, active: number) => {
    const el = outerRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--tilt-ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--glare-x", `${gx.toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${gy.toFixed(1)}%`);
    el.style.setProperty("--glare-o", String(active));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt()) return;
    const el = outerRef.current;
    if (!el) return;
    el.dataset.tilting = "true";
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    const rx = (0.5 - py) * 2 * maxTilt;
    const ry = (px - 0.5) * 2 * maxTilt;

    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      applyTilt(rx, ry, px * 100, py * 100, 1);
      frameRef.current = null;
    });
  };

  const handlePointerLeave = () => {
    if (outerRef.current) {
      outerRef.current.dataset.tilting = "false";
    }
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    applyTilt(0, 0, 50, 50, 0);
  };

  return (
    <div
      ref={outerRef}
      data-tilting="false"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--tilt-rx": "0deg",
          "--tilt-ry": "0deg",
          "--glare-x": "50%",
          "--glare-y": "50%",
          "--glare-o": "0",
          ...style,
        } as CSSProperties
      }
      className={cn("group/tilt relative [perspective:1100px]", className)}
    >
      <div
        className={cn(
          "relative size-full [transform-style:preserve-3d] [transform:rotateX(var(--tilt-rx))_rotateY(var(--tilt-ry))] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[tilting=true]/tilt:transition-none motion-reduce:transform-none motion-reduce:transition-none will-change-transform",
          innerClassName,
        )}
      >
        {children}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-[var(--glare-o)] transition-opacity duration-300 [background:radial-gradient(circle_at_var(--glare-x)_var(--glare-y),color-mix(in_srgb,var(--accent)_22%,white_10%)_0%,transparent_58%)] mix-blend-screen motion-reduce:hidden"
          />
        )}
      </div>
    </div>
  );
};

export default Tilt3DCard;
