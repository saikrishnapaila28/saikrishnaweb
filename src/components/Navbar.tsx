"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, FileText } from "lucide-react";
import { useResume } from "./ResumeContext";
import { SITE_CONFIG } from "@/data/portfolio";

interface NavbarProps {
  onOpenResume?: () => void;
}

const NAV_LINKS = [
  { name: "Work", href: "#work", id: "work" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "About", href: "#about", id: "about" },
  { name: "Contact", href: "#contact", id: "contact" },
] as const;

export default function Navbar({ onOpenResume }: NavbarProps) {
  const { openResume: contextOpenResume } = useResume();
  const handleOpenResume = onOpenResume || contextOpenResume;

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 36);
          if (window.scrollY < 260) {
            setActiveSection("");
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const sectionElements = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-32% 0px -54% 0px", threshold: 0 }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[300] px-4 sm:px-6 lg:px-8 pt-4">
      <div
        className={`max-w-container mx-auto px-4 sm:px-6 h-16 nav-pill flex items-center justify-between gap-4 ${
          isScrolled ? "nav-pill-scrolled" : ""
        }`}
      >
        <a
          href="#top"
          aria-label={`${SITE_CONFIG.name}, back to top`}
          className="inline-flex items-center gap-3 shrink-0 rounded-full py-1 pr-2 text-ink hover:text-accent transition-colors duration-150"
        >
          <span className="relative h-8 w-12 shrink-0">
            <Image
              src="/sk-logo.png"
              alt=""
              fill
              sizes="48px"
              className="object-contain object-left"
              priority
            />
          </span>
          <span className="hidden lg:inline text-sm font-medium whitespace-nowrap">
            {SITE_CONFIG.name}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className="nav-link-item relative px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap"
              >
                {link.name}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleOpenResume}
            className="inline-flex items-center gap-2 min-h-[2.5rem] px-4 rounded-full border border-accent-border bg-paper-2 text-sm font-medium text-ink hover:text-accent hover:bg-paper-3 transition-colors duration-150 whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>Resume</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-ink hover:text-accent hover:bg-paper-2 transition-colors duration-150"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-primary-nav"
          className="md:hidden mt-3 max-w-container mx-auto surface-elevated p-5"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[2.75rem] px-3 rounded-lg flex items-center justify-between text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-accent-soft text-accent"
                      : "text-ink-soft hover:text-ink hover:bg-paper-2"
                  }`}
                >
                  <span>{link.name}</span>
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-rule flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenResume();
                }}
                className="btn-primary w-full"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>View resume</span>
              </button>
              <a
                href={SITE_CONFIG.resumePath}
                download={SITE_CONFIG.resumeFileName}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-secondary w-full"
              >
                <span>Download PDF</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
