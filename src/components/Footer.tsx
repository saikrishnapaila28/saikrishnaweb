import Image from "next/image";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="py-10 border-t border-rule relative z-10 bg-paper">
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative h-7 w-11 shrink-0">
            <Image
              src="/sk-logo.png"
              alt=""
              fill
              sizes="44px"
              className="object-contain object-left"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">{SITE_CONFIG.name}</p>
            <p className="text-sm text-ink-muted">
              Software Engineer, Full-Stack Development & AI Automation
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
          <a
            href="#work"
            className="nav-link-item px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            Work
          </a>
          <a
            href="#experience"
            className="nav-link-item px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            Experience
          </a>
          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-item px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            Resume PDF
          </a>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-item px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-item px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            LinkedIn
          </a>
        </nav>

        <p className="text-sm text-ink-muted whitespace-nowrap">
          © 2026 {SITE_CONFIG.name}
        </p>
      </div>
    </footer>
  );
}
