import Reveal from "./Reveal";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className="py-16 sm:py-20 lg:py-24 relative z-10 section-band-soft border-t border-rule perf-section"
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 space-y-10 lg:space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <h2 className="lg:col-span-5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.025em] leading-[1.06] text-ink">
              Technical skills
            </h2>
            <p className="lg:col-span-7 text-base sm:text-lg text-ink-soft max-w-[50ch] lg:justify-self-end">
              Core languages, full-stack frameworks, deployment tooling and creative automation technologies used across projects.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.title} delay={idx * 0.05} className="flex">
              <div className="liquid-glass liquid-glass-interactive p-6 flex flex-col gap-5 w-full">
                <div className="space-y-1.5 pb-4 border-b border-rule">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {category.title}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {category.note}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="glass-chip px-3 py-1.5 text-sm font-medium"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
