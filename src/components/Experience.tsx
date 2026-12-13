import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { EXPERIENCES } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="py-16 sm:py-20 lg:py-24 relative z-10 border-t border-rule perf-section"
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 space-y-10 lg:space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <h2 className="lg:col-span-5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.025em] leading-[1.06] text-ink">
              Experience
            </h2>
            <p className="lg:col-span-7 text-base sm:text-lg text-ink-soft max-w-[54ch] lg:justify-self-end">
              Hands-on software engineering, SEO performance upgrades, cloud deployment and practical full-stack collaboration.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.company} delay={idx * 0.06}>
              <article className="liquid-glass liquid-glass-interactive p-6 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                {/* Left column: company, role, dates, verified live links */}
                <div className="lg:col-span-4 space-y-2.5 lg:border-r lg:border-rule lg:pr-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 lg:block">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-ink">
                      {exp.company}
                    </h3>
                    <p className="font-mono-tech text-xs sm:text-sm text-ink-muted lg:mt-1.5">
                      {exp.period}
                    </p>
                  </div>
                  <p className="text-base font-medium text-accent">{exp.role}</p>

                  {exp.links && exp.links.length > 0 && (
                    <div className="pt-2 flex flex-wrap items-center gap-2.5">
                      {exp.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-chip inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-soft hover:text-accent"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right column: concise summary, verified contributions, stack */}
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-base sm:text-lg text-ink leading-relaxed max-w-[62ch]">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2.5 text-base text-ink-soft leading-relaxed max-w-[64ch]">
                    {exp.contributions.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="pt-1 flex flex-wrap gap-2">
                    {exp.stack.map((item) => (
                      <li
                        key={item}
                        className="glass-chip px-3 py-1 text-xs font-medium"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
