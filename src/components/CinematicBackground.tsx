import Image from "next/image";

export default function CinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-paper select-none"
    >
      {/* Layer 1: Soft ambient full-bleed color veil so ultrawide and tall screens hold warmth without visible upscaling */}
      <div className="absolute inset-0 opacity-35 scale-105 blur-[3px]">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center select-none pointer-events-none"
        />
      </div>

      {/* Layer 2: Crisp native-proportion greenhouse focal frame (capped near native 1024x585 scale, zero stretch) */}
      <div className="absolute top-0 right-0 w-full md:w-[82%] lg:w-[74%] max-w-[1120px] aspect-[1024/585] hero-focal-mask opacity-95">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          unoptimized
          fetchPriority="high"
          sizes="(max-width: 768px) 100vw, 1120px"
          className="object-cover object-center select-none pointer-events-none"
        />
      </div>

      {/* Directional botanical scrim keeps left typography high-contrast while letting sunlit foliage breathe on the right */}
      <div className="absolute inset-0 hero-scrim-directional" />

      {/* Fixed warm sunlight bloom aligned with the greenhouse glass panes */}
      <div className="absolute inset-0 hero-sun-bloom" />

      {/* Vertical vignette blending seamlessly into the grounded botanical page below */}
      <div className="absolute inset-0 hero-scrim-vertical" />

      {/* Subtle 35mm analog grain */}
      <div className="film-grain" />
    </div>
  );
}
