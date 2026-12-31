import PlanetGlowBackground from "@/components/backgrounds/PlanetGlowBackground";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";

export default function GalacticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_78%_56%_at_18%_78%,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_68%),radial-gradient(ellipse_58%_48%_at_86%_14%,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_70%)]" />
      <div className="kit-pattern !absolute !z-0" />
      <BeamsBackground
        lines={36}
        beams={24}
        className="absolute inset-0 z-10 text-accent opacity-30"
      />
      <PlanetGlowBackground
        position="side"
        speed={0.85}
        className="absolute inset-0 z-20 text-accent opacity-85"
      />
      <div className="absolute inset-0 z-30 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--background)_38%,transparent),color-mix(in_srgb,var(--background)_22%,transparent)_50%,color-mix(in_srgb,var(--background)_42%,transparent))]" />
    </div>
  );
}
