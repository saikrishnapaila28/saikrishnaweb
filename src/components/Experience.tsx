import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { EXPERIENCES } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="py-24 sm:py-32 relative z-10 bg-paper-2 border-t border-rule"
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 space-y-14">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h2 className="lg:col-span-5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.025em] leading-[1.06] text-ink">
              Experience
            </h2>
            <p className="lg:col-span-7 text-base sm:text-lg text-ink-muted max-w-[52ch] lg:justify-self-end">
              Production Next.js web engineering, SEO optimization, cloud content deployment and full-stack collaboration.
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-rule border-y border-rule">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.company} delay={idx * 0.06}>
              <article className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left column: company, role, dates, verified live links */}
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 lg:block">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-ink">
                      {exp.company}
                    </h3>
                    <p className="text-sm text-ink-muted lg:mt-1">{exp.period}</p>
                  </div>
                  <p className="text-base font-medium text-accent">{exp.role}</p>

                  {exp.links && exp.links.length > 0 && (
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      {exp.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-accent underline decoration-rule-strong underline-offset-4 hover:decoration-accent transition-colors duration-150"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right column: concise summary, verified contributions, stack */}
                <div className="lg:col-span-8 space-y-5">
                  <p className="text-base sm:text-lg text-ink leading-relaxed max-w-[60ch]">
                    {exp.summary}
                  </p>

                  <ul className="space-y-3 text-base text-ink-soft leading-relaxed max-w-[64ch]">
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
                        className="px-3 py-1 rounded-md bg-paper border border-rule text-xs font-medium text-ink-muted"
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
