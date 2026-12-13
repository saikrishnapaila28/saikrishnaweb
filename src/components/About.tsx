import Reveal from "./Reveal";
import { CREATIVE_INTERESTS, EDUCATION, SITE_CONFIG } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="py-24 sm:py-32 relative z-10 bg-paper border-t border-rule"
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: personal voice, creative identity & currently building */}
          <Reveal className="lg:col-span-7 space-y-8">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.025em] leading-[1.06] text-ink">
              About & creative practice
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-ink-soft leading-relaxed max-w-[60ch]">
              <p>
                Beyond software engineering, I explore music composition, music production, 3D animation, photography and creative technology. I am interested in building systems that bring technical ideas and creative experiences together.
              </p>
              <p>
                That crossover shapes how I engineer software: from deterministic 3D animation pipelines and offline audio mixing in Beyond Glyphs to production Next.js interfaces and containerized backend services.
              </p>
            </div>

            {/* Compact verified "Currently building" block */}
            <div className="pt-6 border-t border-rule space-y-2 max-w-[58ch]">
              <h3 className="text-sm font-semibold text-accent">
                Currently building
              </h3>
              <p className="text-base text-ink leading-relaxed">
                Refining reusable scene direction and audio workflows for Beyond Glyphs episodes while maintaining Next.js web applications and platform updates at Gridixa.
              </p>
            </div>
          </Reveal>

          {/* Right column: Education, creative interests & base */}
          <Reveal className="lg:col-span-5" delay={0.08}>
            <div className="surface-well p-6 sm:p-8 space-y-7">
              <div className="space-y-2 pb-6 border-b border-rule">
                <h3 className="text-sm font-semibold text-accent">Education</h3>
                <p className="font-display text-xl font-semibold text-ink">
                  {EDUCATION.institution}
                </p>
                <p className="text-base text-ink-soft">{EDUCATION.degree}</p>
                <p className="text-sm text-ink-muted">{EDUCATION.period}</p>
              </div>

              <div className="space-y-3 pb-6 border-b border-rule">
                <h3 className="text-sm font-semibold text-accent">
                  Creative interests
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {CREATIVE_INTERESTS.map((interest) => (
                    <li
                      key={interest}
                      className="px-3 py-1.5 rounded-md bg-paper border border-rule text-sm text-ink-soft"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-ink-muted">Based in</span>
                <span className="font-medium text-ink">{SITE_CONFIG.location}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
