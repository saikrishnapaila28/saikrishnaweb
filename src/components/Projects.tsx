"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Reveal from "./Reveal";
import { PROJECTS } from "@/data/portfolio";

type BeyondGlyphsView = "storyboard" | "cast" | "architecture";

const PIPELINE_STAGES = [
  {
    step: "01",
    name: "Script & narration intake",
    detail:
      "Reads episode script, voiceover duration and phrase alignment to lock scene timing.",
  },
  {
    step: "02",
    name: "World & camera direction",
    detail:
      "Evaluates camera-independent 3D rigs and subject-aware shots in Three.js and Remotion.",
  },
  {
    step: "03",
    name: "Offline audio stem mix",
    detail:
      "Mixes dialogue, music, ambience and frame-aligned Foley stems offline at 48 kHz.",
  },
  {
    step: "04",
    name: "Storyboard review gate",
    detail:
      "Renders a low-cost contact sheet with lenses, angles and audio cues before GPU encoding.",
  },
  {
    step: "05",
    name: "NVENC final render",
    detail:
      "Outputs 1080 × 1920 at 30 FPS via FFmpeg h264_nvenc tuned for a 6 GB VRAM laptop GPU.",
  },
] as const;

export default function Projects() {
  const [activeView, setActiveView] = useState<BeyondGlyphsView>("storyboard");

  const [beyondGlyphs, campxTask, uncertaCat] = PROJECTS;

  return (
    <section
      id="work"
      tabIndex={-1}
      className="py-16 sm:py-20 lg:py-24 relative z-10 section-band-soft border-t border-rule"
    >
      <div className="max-w-container mx-auto px-6 sm:px-8 lg:px-12 space-y-12 lg:space-y-16">
        {/* Section Heading */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <h2 className="lg:col-span-6 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.025em] leading-[1.06] text-ink">
              Selected work
            </h2>
            <p className="lg:col-span-6 text-base sm:text-lg text-ink-soft max-w-[48ch] lg:justify-self-end">
              Engineering systems spanning local 3D animation pipelines, containerized backend infrastructure and applied machine-learning research.
            </p>
          </div>
        </Reveal>

        {/* FLAGSHIP SHOWCASE: Project 01 — Beyond Glyphs */}
        <Reveal>
          <article className="liquid-glass liquid-glass-interactive p-6 sm:p-8 lg:p-10 space-y-8">
            {/* Project header bar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-6 border-b border-rule items-end">
              <div className="lg:col-span-8 space-y-1.5">
                <p className="text-sm text-accent font-medium">
                  Flagship engineering system ({beyondGlyphs.period})
                </p>
                <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.02em] leading-[1.08] text-ink">
                  {beyondGlyphs.title}
                </h3>
                <p className="text-lg sm:text-xl text-ink-soft">
                  {beyondGlyphs.subtitle}
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="text-sm text-ink-muted">Status</p>
                <p className="text-base font-medium text-ink mt-0.5">
                  {beyondGlyphs.status}
                </p>
              </div>
            </div>

            {/* Interactive Verified Production Showcase */}
            <div className="space-y-4">
              <div
                role="tablist"
                aria-label="Beyond Glyphs views"
                className="flex flex-wrap items-center gap-2.5"
              >
                {(
                  [
                    { id: "storyboard", label: "Storyboard contact sheet" },
                    { id: "cast", label: "Cast rig lineup" },
                    { id: "architecture", label: "Pipeline architecture" },
                  ] as const
                ).map((tab) => {
                  const selected = activeView === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`bg-tab-${tab.id}`}
                      aria-selected={selected}
                      aria-controls={`bg-panel-${tab.id}`}
                      onClick={() => setActiveView(tab.id)}
                      className={
                        selected
                          ? "btn-primary min-h-[2.625rem] px-4 text-sm"
                          : "liquid-glass btn-secondary min-h-[2.625rem] px-4 text-sm"
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Panel 1: Real Storyboard Render */}
              {activeView === "storyboard" && (
                <div
                  id="bg-panel-storyboard"
                  role="tabpanel"
                  aria-labelledby="bg-tab-storyboard"
                >
                  <figure className="rounded-xl overflow-hidden border border-rule glass-inset-panel">
                    <div className="relative aspect-[16/9] w-full">
                      <Image
                        src="/projects/beyond-glyphs-storyboard.jpg"
                        alt="Beyond Glyphs eight-shot 9:16 portrait storyboard contact sheet showing camera framing, lens specs, movement and audio cues"
                        fill
                        unoptimized
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 1024px) 100vw, 1200px"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-5 py-3.5 border-t border-rule flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-ink-soft">
                      <span>
                        Automated previsualization contact sheet rendered directly from the Beyond Glyphs engine (8 vertical 9:16 shots with focal lengths, camera moves and audio cues).
                      </span>
                      <span className="font-mono-tech text-xs text-accent shrink-0">
                        1080 × 1920 @ 30 FPS
                      </span>
                    </figcaption>
                  </figure>
                </div>
              )}

              {/* Panel 2: Real Cast Lineup Render */}
              {activeView === "cast" && (
                <div
                  id="bg-panel-cast"
                  role="tabpanel"
                  aria-labelledby="bg-tab-cast"
                >
                  <figure className="rounded-xl overflow-hidden border border-rule glass-inset-panel">
                    <div className="relative aspect-[16/9] w-full">
                      <Image
                        src="/projects/beyond-glyphs-cast.jpg"
                        alt="Beyond Glyphs reusable character rig lineup showing metric scale references from 0.56 m to 1.98 m"
                        fill
                        unoptimized
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 1024px) 100vw, 1200px"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-5 py-3.5 border-t border-rule flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-ink-soft">
                      <span>
                        Locked character rigs and metric height validation sheet shared across recurring episodes for visual continuity.
                      </span>
                      <span className="font-mono-tech text-xs text-accent shrink-0">
                        Reusable Three.js rigs
                      </span>
                    </figcaption>
                  </figure>
                </div>
              )}

              {/* Panel 3: Verified 5-Stage Pipeline Architecture */}
              {activeView === "architecture" && (
                <div
                  id="bg-panel-architecture"
                  role="tabpanel"
                  aria-labelledby="bg-tab-architecture"
                  className="glass-inset-panel p-6 sm:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-5 border-b border-rule">
                    <h4 className="font-display text-xl font-semibold text-ink">
                      Local episodic production pipeline
                    </h4>
                    <span className="font-mono-tech text-xs text-accent">
                      Remotion + Three.js + FFmpeg NVENC
                    </span>
                  </div>
                  <ol className="grid grid-cols-1 md:grid-cols-5 gap-5 pt-5">
                    {PIPELINE_STAGES.map((stage) => (
                      <li
                        key={stage.step}
                        className="space-y-2 md:border-l md:first:border-l-0 md:first:pl-0 md:pl-5 border-rule"
                      >
                        <span className="font-mono-tech text-xs text-accent block">
                          Stage {stage.step}
                        </span>
                        <p className="text-sm font-semibold text-ink">
                          {stage.name}
                        </p>
                        <p className="text-sm text-ink-soft leading-relaxed">
                          {stage.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            {/* Editorial Narrative + Verified Technical Specs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-2">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-base sm:text-lg text-ink leading-relaxed max-w-[62ch]">
                  {beyondGlyphs.summary}
                </p>

                <div className="space-y-1.5">
                  <h4 className="text-sm font-semibold text-ink">
                    Problem addressed
                  </h4>
                  <p className="text-base text-ink-soft leading-relaxed max-w-[62ch]">
                    {beyondGlyphs.problem}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-ink">
                    What I built
                  </h4>
                  <ul className="space-y-2 text-base text-ink-soft leading-relaxed">
                    {beyondGlyphs.built.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <details className="group border-t border-rule pt-4">
                  <summary className="cursor-pointer list-none inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors duration-150">
                    <span>Key engineering decisions</span>
                    <ChevronDown
                      className="w-4 h-4 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <ul className="mt-3.5 space-y-2 text-sm sm:text-base text-ink-soft leading-relaxed">
                    {beyondGlyphs.decisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-rule-strong shrink-0"
                        />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>

              <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-rule lg:pl-9">
                <div>
                  <h4 className="text-sm font-semibold text-ink pb-2.5 border-b border-rule">
                    Verified production specs
                  </h4>
                  <dl className="divide-y divide-rule text-sm">
                    {beyondGlyphs.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-3 flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-ink-muted">{spec.label}</dt>
                        <dd className="font-mono-tech text-ink text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-ink">
                    Technology stack
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {beyondGlyphs.stack.map((tech) => (
                      <li
                        key={tech}
                        className="glass-chip px-3 py-1.5 text-sm font-medium"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* ASYMMETRIC SPLIT: Project 02 (CampxTask, 7 cols) + Project 03 (UncertaCat, 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Project 02: CampxTask */}
          <Reveal className="lg:col-span-7 flex">
            <article className="liquid-glass liquid-glass-interactive p-6 sm:p-8 flex flex-col justify-between gap-6 w-full">
              <div className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-rule">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      {campxTask.title}
                    </h3>
                    <p className="text-base text-accent font-medium">
                      {campxTask.subtitle}
                    </p>
                  </div>
                  <span className="text-sm text-ink-muted">{campxTask.period}</span>
                </div>

                <p className="text-base text-ink-soft leading-relaxed">
                  {campxTask.summary}
                </p>

                {/* Verified Local Kubernetes & Docker Topology */}
                <div
                  aria-label="CampxTask local Kubernetes deployment architecture"
                  className="glass-inset-panel p-4 sm:p-5 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech text-ink-muted">
                    <span>Local cluster topology</span>
                    <span className="text-accent">k8s/deployment.yaml + service.yaml</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono-tech">
                    <div className="glass-chip p-3 space-y-1">
                      <div className="text-accent font-semibold">NodePort service</div>
                      <div className="text-ink">campxtask-service</div>
                      <div className="text-ink-muted">TCP :30080 to :5000</div>
                    </div>
                    <div className="glass-chip p-3 space-y-1">
                      <div className="text-accent font-semibold">2 ready replicas</div>
                      <div className="text-ink">Gunicorn + Flask</div>
                      <div className="text-ink-muted">python:3.12-slim</div>
                    </div>
                    <div className="glass-chip p-3 space-y-1">
                      <div className="text-accent font-semibold">Health & tests</div>
                      <div className="text-ink">GET /health probes</div>
                      <div className="text-ink-muted">9 passing pytest tests</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-ink">
                    What I built and verified
                  </h4>
                  <ul className="space-y-2 text-sm sm:text-base text-ink-soft leading-relaxed">
                    {campxTask.built.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <details className="group border-t border-rule pt-3.5">
                  <summary className="cursor-pointer list-none inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors duration-150">
                    <span>Engineering decisions</span>
                    <ChevronDown
                      className="w-4 h-4 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <ul className="mt-3 space-y-2 text-sm text-ink-soft leading-relaxed">
                    {campxTask.decisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-rule-strong shrink-0"
                        />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>

              <div className="pt-5 border-t border-rule flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <ul className="flex flex-wrap gap-2">
                  {campxTask.stack.map((tech) => (
                    <li
                      key={tech}
                      className="glass-chip px-2.5 py-1 text-xs font-medium"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {campxTask.repoUrl && (
                  <a
                    href={campxTask.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass btn-secondary shrink-0"
                  >
                    <span>{campxTask.repoLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>

          {/* Project 03: UncertaCat */}
          <Reveal className="lg:col-span-5 flex" delay={0.08}>
            <article className="liquid-glass liquid-glass-interactive p-6 sm:p-8 flex flex-col justify-between gap-6 w-full">
              <div className="space-y-5">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-rule">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      {uncertaCat.title}
                    </h3>
                    <p className="text-base text-accent font-medium">
                      {uncertaCat.subtitle}
                    </p>
                  </div>
                  <span className="text-sm text-ink-muted shrink-0">
                    {uncertaCat.period}
                  </span>
                </div>

                <p className="text-base text-ink-soft leading-relaxed">
                  {uncertaCat.summary}
                </p>

                <div className="space-y-1.5">
                  <h4 className="text-sm font-semibold text-ink">
                    Research motivation
                  </h4>
                  <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                    {uncertaCat.problem}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-ink">
                    Implementation & scope
                  </h4>
                  <ul className="space-y-2 text-sm sm:text-base text-ink-soft leading-relaxed">
                    {uncertaCat.built.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <dl className="divide-y divide-rule border-y border-rule text-sm">
                  {uncertaCat.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-2.5 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-ink-muted">{spec.label}</dt>
                      <dd className="text-ink font-medium text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <ul className="flex flex-wrap gap-2 pt-2">
                {uncertaCat.stack.map((tech) => (
                  <li
                    key={tech}
                    className="glass-chip px-3 py-1 text-xs font-medium"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
