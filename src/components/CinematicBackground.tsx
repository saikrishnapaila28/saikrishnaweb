import Image from "next/image";

export default function CinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-paper select-none"
    >
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        quality={85}
        className="object-cover object-center md:object-[55%_32%] select-none pointer-events-none"
      />

      {/* Directional botanical scrim keeps left typography high-contrast while letting sunlit foliage breathe on the right */}
      <div className="absolute inset-0 hero-scrim-directional" />

      {/* Fixed warm sunlight bloom aligned with the greenhouse glass panes */}
      <div className="absolute inset-0 hero-sun-bloom" />

      {/* Vertical vignette blending seamlessly into the grounded dark paper below */}
      <div className="absolute inset-0 hero-scrim-vertical" />

      {/* Subtle 35mm analog grain */}
      <div className="film-grain" />
    </div>
  );
}
