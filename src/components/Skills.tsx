import Reveal from "./Reveal";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className="py-24 sm:py-32 relative z-10 bg-paper border-t border-rule"
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 space-y-14">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h2 className="lg:col-span-5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.025em] leading-[1.06] text-ink">
              Technical skills
            </h2>
            <p className="lg:col-span-7 text-base sm:text-lg text-ink-muted max-w-[48ch] lg:justify-self-end">
              Core languages, full-stack frameworks, deployment tooling and creative automation technologies used in production.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.title} delay={idx * 0.05}>
              <div className="pt-5 border-t border-rule-strong space-y-4">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {category.title}
                </h3>
                <ul className="space-y-2.5 text-base text-ink-soft">
                  {category.items.map((skill) => (
                    <li key={skill} className="leading-snug">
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
