"use client";

import { useEffect, useRef } from "react";
import { X, Download, FileText, ExternalLink } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCES,
  PROJECTS,
  SITE_CONFIG,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-paper/75 backdrop-blur-md"
    >
      <div className="relative w-full max-w-4xl max-h-[90dvh] liquid-glass glass-modal-surface overflow-hidden flex flex-col text-ink">
        {/* Header bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-rule bg-paper-2 shrink-0 gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium text-ink truncate font-mono-tech">
              {SITE_CONFIG.resumeFileName}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={SITE_CONFIG.resumePath}
              download={SITE_CONFIG.resumeFileName}
              className="btn-primary text-sm min-h-[2.5rem] px-4"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-paper-3 border border-rule text-ink-soft hover:text-ink hover:border-accent-border transition-colors duration-150 shrink-0"
              aria-label="Close resume preview"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Document Body */}
        <div className="p-5 sm:p-10 overflow-y-auto space-y-8">
          <div className="border-b border-rule pb-6 space-y-2.5">
            <h1
              id="resume-modal-title"
              className="text-3xl sm:text-4xl font-display font-semibold text-ink"
            >
              {SITE_CONFIG.name}
            </h1>
            <p className="text-base text-accent font-medium">
              {SITE_CONFIG.role}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted pt-1">
              <span>{SITE_CONFIG.location}</span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hover:text-accent transition-colors duration-150"
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-150"
              >
                github.com/saikrishnapaila28
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-150"
              >
                linkedin.com/in/saikrishnapaila
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-accent">
              Professional summary
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              B.Tech Computer Science (Data Science) student and software engineer with hands-on experience in full-stack web development, SEO, cloud deployment and AI-assisted video automation. Builds reusable production workflows, containerized applications and applied machine-learning prototypes.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-accent">Experience</h2>
            <div className="space-y-5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.company} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm sm:text-base">
                    <span className="font-semibold text-ink">
                      {exp.company}, {exp.role}
                    </span>
                    <span className="text-sm text-ink-muted">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-ink-soft space-y-1">
                    {exp.contributions.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-accent">
              Selected projects
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm sm:text-base">
                    <span className="font-semibold text-ink">
                      {proj.title}, {proj.subtitle}
                    </span>
                    <span className="text-sm text-ink-muted">{proj.period}</span>
                  </div>
                  <p className="text-sm text-ink-soft leading-relaxed">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-rule text-sm">
            <div className="space-y-2">
              <h2 className="font-semibold text-accent">Technical skills</h2>
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.title} className="text-ink-soft leading-relaxed">
                  <strong className="text-ink font-medium">{cat.title}: </strong>
                  {cat.items.join(", ")}
                </p>
              ))}
            </div>

            <div className="space-y-2">
              <h2 className="font-semibold text-accent">Education</h2>
              <p className="font-semibold text-ink">{EDUCATION.institution}</p>
              <p className="text-ink-soft">{EDUCATION.degree}</p>
              <p className="text-ink-muted">{EDUCATION.period}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-4 border-t border-rule bg-paper-2 flex items-center justify-between gap-4 text-sm text-ink-muted shrink-0">
          <span className="truncate">Official PDF resume, {SITE_CONFIG.name}</span>
          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover underline underline-offset-4 shrink-0 whitespace-nowrap"
          >
            <span>Open PDF in new tab</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
