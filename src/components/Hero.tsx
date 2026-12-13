"use client";

import { ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import { useResume } from "./ResumeContext";
import CinematicBackground from "./CinematicBackground";
import SynthSparkles from "./SynthSparkles";
import { SITE_CONFIG } from "@/data/portfolio";

interface HeroProps {
  onOpenResume?: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const { openResume: contextOpenResume } = useResume();
  const handleOpenResume = onOpenResume || contextOpenResume;

  return (
    <section
      id="top"
      className="relative min-h-[92dvh] flex items-end md:items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      <CinematicBackground />
      <SynthSparkles />

      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Primary editorial column */}
          <div className="lg:col-span-8 space-y-6">
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-semibold tracking-[-0.03em] leading-[1.02] text-ink max-w-[16ch]">
              {SITE_CONFIG.name}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-accent max-w-[44ch]">
              {SITE_CONFIG.role}
            </p>

            <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-[54ch]">
              {SITE_CONFIG.heroIntro}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <a href="#work" className="btn-primary">
                <span>Explore my work</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleOpenResume}
                className="btn-secondary"
              >
                <FileText className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>View resume</span>
              </button>

              <div className="flex items-center gap-2.5 sm:pl-2 sm:border-l sm:border-rule-strong">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="btn-icon"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="btn-icon"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Quiet right-side editorial ledger grounded against the sunlit greenhouse */}
          <aside
            aria-label="Current overview"
            className="lg:col-span-4 lg:border-l lg:border-rule-strong lg:pl-8 pt-6 lg:pt-0 border-t border-rule lg:border-t-0"
          >
            <dl className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-5 text-sm">
              <div>
                <dt className="text-ink-muted">Current role</dt>
                <dd className="text-ink font-medium mt-1">
                  Software Engineer at Gridixa
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Flagship build</dt>
                <dd className="text-ink font-medium mt-1">
                  Beyond Glyphs 3D animation pipeline
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Location</dt>
                <dd className="text-ink font-medium mt-1">
                  {SITE_CONFIG.location}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
