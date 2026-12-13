import Image from "next/image";

export default function CinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-lvh pointer-events-none z-0 overflow-hidden bg-paper select-none"
      style={{
        transform: "translate3d(0, 0, 0)",
        contain: "strict",
      }}
    >
      {/* Exact native 4K (3840x2176) botanical greenhouse with mild 3px optical depth-of-field blur */}
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        unoptimized
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[58%_32%] md:object-[50%_35%] blur-[3px] scale-[1.018] select-none pointer-events-none"
      />

      {/* Soft deep charcoal atmospheric base layer grounding the scene without muddying sunset warmth */}
      <div className="absolute inset-0 bg-veil-charcoal" />

      {/* Balanced directional reading scrim */}
      <div className="absolute inset-0 bg-veil-directional" />

      {/* Cinema edge vignette */}
      <div className="absolute inset-0 bg-veil-vertical" />

      {/* Ultra-fine 35mm analog grain */}
      <div className="film-grain" />
    </div>
  );
}
