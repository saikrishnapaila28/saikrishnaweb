"use client";

import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight, Download } from "lucide-react";
import Reveal from "./Reveal";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="py-16 sm:py-20 lg:py-24 relative z-10 section-band-soft border-t border-rule perf-section"
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12">
        <Reveal>
          <div className="liquid-glass liquid-glass-interactive p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.025em] leading-[1.06] text-ink max-w-[18ch]">
                Let&rsquo;s build something worthwhile together.
              </h2>
              <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-[52ch]">
                Open to software engineering internships, full-stack product roles, AI automation collaborations and select freelance work.
              </p>

              <div className="pt-2">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-mono-tech text-lg sm:text-2xl text-accent hover:text-accent-hover underline decoration-accent-border underline-offset-8 transition-colors duration-150 break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <a href={`mailto:${SITE_CONFIG.email}`} className="btn-primary">
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="liquid-glass btn-secondary"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <a
                  href={SITE_CONFIG.resumePath}
                  download={SITE_CONFIG.resumeFileName}
                  className="liquid-glass btn-secondary"
                >
                  <Download className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>Download resume</span>
                </a>
              </div>

              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10 space-y-4">
              <h3 className="text-sm font-semibold text-ink-muted">
                Profiles & details
              </h3>

              <ul className="divide-y divide-rule border-y border-rule text-base">
                <li>
                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-row-link px-3 -mx-3 rounded-lg py-4 flex items-center justify-between gap-4 text-ink"
                  >
                    <span>GitHub</span>
                    <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                      <span>saikrishnapaila28</span>
                      <ArrowUpRight className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-row-link px-3 -mx-3 rounded-lg py-4 flex items-center justify-between gap-4 text-ink"
                  >
                    <span>LinkedIn</span>
                    <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                      <span>saikrishnapaila</span>
                      <ArrowUpRight className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    </span>
                  </a>
                </li>
                <li className="py-4 flex items-center justify-between gap-4 text-ink">
                  <span>Location</span>
                  <span className="text-sm text-ink-muted">
                    {SITE_CONFIG.location}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
