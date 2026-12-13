"use client";

import { ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import { useResume } from "./ResumeContext";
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
      className="relative min-h-[82dvh] lg:min-h-[86dvh] flex items-end md:items-center pt-28 pb-12 sm:pt-32 sm:pb-16"
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Primary editorial column */}
          <div className="lg:col-span-8 space-y-5">
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-semibold tracking-[-0.03em] leading-[1.03]">
              <span className="block">
                <span className="text-ink">Sai </span>
                <span className="text-sunset-krishna">Krishna</span>
              </span>
              <span className="block text-ink">Paila</span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-accent max-w-[46ch]">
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
                className="liquid-glass btn-secondary"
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
                  className="liquid-glass btn-icon"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="liquid-glass btn-icon"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Translucent liquid-glass profile overview card */}
          <aside
            aria-label="Profile overview"
            className="lg:col-span-4 liquid-glass liquid-glass-interactive p-6"
          >
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 text-sm">
              <div className="pb-3.5 border-b border-rule sm:border-b-0 sm:pb-0 lg:border-b lg:pb-3.5">
                <dt className="text-ink-muted">Focus</dt>
                <dd className="text-ink font-medium mt-1">
                  Full-Stack Web & AI Automation
                </dd>
              </div>
              <div className="pb-3.5 border-b border-rule sm:border-b-0 sm:pb-0 lg:border-b lg:pb-3.5">
                <dt className="text-ink-muted">Flagship build</dt>
                <dd className="text-ink font-medium mt-1">
                  Beyond Glyphs 3D animation pipeline
                </dd>
              </div>
              <div className="pb-3.5 border-b border-rule sm:border-b-0 sm:pb-0 lg:border-b lg:pb-3.5">
                <dt className="text-ink-muted">Education</dt>
                <dd className="text-ink font-medium mt-1">
                  B.Tech CSE (Data Science), IILM University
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
