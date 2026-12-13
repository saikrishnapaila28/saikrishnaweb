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
      {/* Exact native 4K (3840x2176) botanical greenhouse fixed to viewport — zero stretching, zero recompression */}
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        unoptimized
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[58%_32%] md:object-[50%_35%] select-none pointer-events-none"
      />

      {/* Minimal directional reading scrim preserving original golden sunlight and botanical foliage */}
      <div className="absolute inset-0 bg-veil-directional" />

      {/* Minimal top and bottom vignette */}
      <div className="absolute inset-0 bg-veil-vertical" />

      {/* Ultra-fine 35mm analog grain */}
      <div className="film-grain" />
    </div>
  );
}
