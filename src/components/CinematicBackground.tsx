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
      {/* Responsive picture: 1280px master on phones/tablets (~9x lower GPU RAM), untouched 4K (3840x2176) on desktop */}
      <picture className="block w-full h-full">
        <source media="(max-width: 1024px)" srcSet="/hero-bg-mobile.jpg" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-bg.jpg"
          alt=""
          width={3840}
          height={2176}
          fetchPriority="high"
          decoding="async"
          className="hero-bg-img w-full h-full object-cover object-[58%_32%] md:object-[50%_35%] select-none pointer-events-none"
        />
      </picture>

      {/* Soft deep charcoal atmospheric base layer grounding the scene without muddying sunset warmth */}
      <div className="absolute inset-0 bg-veil-charcoal" />

      {/* Balanced directional reading scrim */}
      <div className="absolute inset-0 bg-veil-directional" />

      {/* Cinema edge vignette */}
      <div className="absolute inset-0 bg-veil-vertical" />

      {/* Ultra-fine 35mm analog grain (disabled automatically on mobile/low-end via CSS) */}
      <div className="film-grain" />
    </div>
  );
}
