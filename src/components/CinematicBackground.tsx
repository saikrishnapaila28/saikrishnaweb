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
      {/* Full-viewport fixed greenhouse photograph preserving native aspect ratio via cover (never stretched to document height) */}
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        unoptimized
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center md:object-[56%_36%] select-none pointer-events-none"
      />

      {/* Restrained directional veil protects reading contrast while keeping golden sunlight and foliage vivid behind glass */}
      <div className="absolute inset-0 bg-veil-directional" />

      {/* Fixed warm sunlit greenhouse bloom */}
      <div className="absolute inset-0 bg-sun-bloom" />

      {/* Subtle top and bottom vignette */}
      <div className="absolute inset-0 bg-veil-vertical" />

      {/* Ultra-fine 35mm analog grain */}
      <div className="film-grain" />
    </div>
  );
}
