"use client";

import { useState } from "react";
import Link from "next/link";
import { exhibitionChapters } from "@/data/exhibition";
import { projectsData, Project } from "@/data/projects";
import { ProjectImagePlaceholder } from "@/components/projects/ProjectImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";

const ROMAN_NUMERALS = ["I", "II", "III"] as const;

function getTopTechTags(project: Project, limit: number): string[] {
  return [
    ...(project.technologyStack.aiMl || []),
    ...(project.technologyStack.backend || []),
    ...(project.technologyStack.frontend || []),
    ...(project.technologyStack.database || []),
  ].slice(0, limit);
}

function FlagshipFolio({ project }: { project: Project }) {
  const techTags = getTopTechTags(project, 7);

  return (
    <article className="group relative py-10 sm:py-14 border-t border-[#d3ac64]/30 space-y-10">
      {/* Soft feathered backdrop strictly behind editorial text — no boxy card walls */}
      <div
        className="absolute inset-0 -mx-4 sm:-mx-8 rounded-sm pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 72% 45%, rgba(14, 11, 8, 0.76) 0%, rgba(14, 11, 8, 0.48) 52%, transparent 88%)",
        }}
        aria-hidden="true"
      />

      {/* Top Curatorial Meta Line */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-[#d3ac64] text-[10px]" aria-hidden="true">
            ◆
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#d3ac64] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
            Folio I · Flagship Commission
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#f5efe3]/80 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
          {project.category}
        </span>
      </div>

      {/* Main Monumental Asymmetric Spread */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Visual Plate (7 cols) — Framed directly over the fresco */}
        <div className="lg:col-span-7">
          <Link
            href={`/projects/${project.slug}`}
            className="block focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
            aria-label={`Inspect ${project.title} case study`}
          >
            <ProjectImagePlaceholder
              title={project.title}
              category={project.category}
              src={project.screenshot?.src}
              alt={project.screenshot?.alt || `${project.title} Dashboard`}
              caption={project.screenshot?.caption}
            />
          </Link>
        </div>

        {/* Editorial Details (5 cols) — Floating cleanly over feathered shadow */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[54px] tracking-tight text-[#f5efe3] leading-[1.02] drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)]">
              <Link
                href={`/projects/${project.slug}`}
                className="hover:text-[#d3ac64] transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                {project.title}
              </Link>
            </h3>

            <p className="font-serif italic text-lg sm:text-xl text-[#efe5d0] leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              {project.subtitle}
            </p>

            <div
              className="h-px w-20 bg-gradient-to-r from-[#d3ac64]/85 to-transparent"
              aria-hidden="true"
            />

            <p className="text-sm sm:text-[15px] text-[#e6dcc8] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              {project.shortDescription}
            </p>
          </div>

          {/* Tech Stack Tags — Delicate hairline pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {techTags.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[#d3ac64]/35 bg-[#120e0a]/55 backdrop-blur-[2px] text-[#f5efe3]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-[#d3ac64]/20">
            <Link
              href={`/projects/${project.slug}`}
              className="group/cta gallery-btn-primary font-mono text-xs uppercase tracking-[0.18em] px-5 py-2.5 font-medium inline-flex items-center gap-2.5 rounded-[1px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#d3ac64]"
            >
              <span className="text-[#d3ac64] text-[9px]" aria-hidden="true">
                ◆
              </span>
              <span>Inspect Case Study</span>
              <span
                className="text-[#d3ac64] transition-transform duration-200 group-hover/cta:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
            </Link>

            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#e6dcc8] hover:text-[#d3ac64] transition-colors border-b border-[#d3ac64]/40 pb-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
              >
                GitHub ↗
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#f5efe3] hover:text-[#d3ac64] transition-colors border-b border-[#d3ac64] pb-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Architectural Highlights — Blended strip with vertical gold hairlines */}
      {project.architectureHighlights.length > 0 && (
        <div className="relative z-10 pt-8 border-t border-[#d3ac64]/20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.architectureHighlights.map((highlight, idx) => (
            <div
              key={highlight.label}
              className="pl-4 border-l border-[#d3ac64]/55 space-y-1.5 bg-gradient-to-r from-[#0e0b08]/55 to-transparent py-1 pr-2"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d3ac64] block drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                0{idx + 1} · {highlight.label}
              </span>
              <p className="text-xs sm:text-[13px] text-[#e6dcc8]/90 font-light leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                {highlight.detail}
              </p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function SupportingFolio({
  project,
  roman,
  reverseVisual = false,
}: {
  project: Project;
  roman: string;
  reverseVisual?: boolean;
}) {
  const techTags = getTopTechTags(project, 6);

  return (
    <article className="group relative py-10 sm:py-14 border-t border-[#d3ac64]/25 space-y-8">
      {/* Directional feathered gradient — concentrated on the text side, leaving the painting open around the visual */}
      <div
        className="absolute inset-0 -mx-4 sm:-mx-8 rounded-sm pointer-events-none"
        style={{
          background: reverseVisual
            ? "radial-gradient(ellipse at 74% 50%, rgba(14, 11, 8, 0.78) 0%, rgba(14, 11, 8, 0.45) 50%, transparent 86%)"
            : "radial-gradient(ellipse at 26% 50%, rgba(14, 11, 8, 0.78) 0%, rgba(14, 11, 8, 0.45) 50%, transparent 86%)",
        }}
        aria-hidden="true"
      />

      {/* Top Metadata Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="text-[#d3ac64] text-[9px]" aria-hidden="true">
            ◆
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d3ac64] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
            Folio {roman}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e6dcc8]/80 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
          {project.category}
        </span>
      </div>

      {/* Asymmetric 12-Col Spread (alternates image left vs right) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Visual Column (6 cols) */}
        <div
          className={`lg:col-span-6 ${
            reverseVisual ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="block focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
            aria-label={`Inspect ${project.title} case study`}
          >
            <ProjectImagePlaceholder
              title={project.title}
              category={project.category}
              src={project.screenshot?.src}
              alt={project.screenshot?.alt || `${project.title} Interface`}
              caption={project.screenshot?.caption}
            />
          </Link>
        </div>

        {/* Narrative Column (6 cols) */}
        <div
          className={`lg:col-span-6 space-y-5 ${
            reverseVisual ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="space-y-2.5">
            <h3 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#f5efe3] leading-[1.06] drop-shadow-[0_3px_16px_rgba(0,0,0,0.9)]">
              <Link
                href={`/projects/${project.slug}`}
                className="hover:text-[#d3ac64] transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                {project.title}
              </Link>
            </h3>
            <p className="font-serif italic text-base sm:text-lg text-[#efe5d0] leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {project.subtitle}
            </p>
          </div>

          <div
            className="h-px w-16 bg-gradient-to-r from-[#d3ac64]/80 to-transparent"
            aria-hidden="true"
          />

          <p className="text-sm sm:text-[15px] text-[#e6dcc8] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            {project.shortDescription}
          </p>

          {/* Reported Metrics (e.g., Monsoon calibration scores) */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {project.metrics.map((m) => (
                <div
                  key={m.value}
                  className="p-2.5 bg-[#120e0a]/60 backdrop-blur-[2px] border border-[#d3ac64]/30"
                >
                  <div className="font-serif text-xl font-semibold text-[#d3ac64] leading-none">
                    {m.metric}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[#f5efe3] mt-1">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* First Highlight Note */}
          {project.architectureHighlights[0] && (
            <div className="pl-3.5 border-l border-[#d3ac64]/55 space-y-0.5 bg-gradient-to-r from-[#0e0b08]/55 to-transparent py-1 pr-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d3ac64] block">
                {project.architectureHighlights[0].label}
              </span>
              <p className="text-xs text-[#e6dcc8]/90 font-light leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                {project.architectureHighlights[0].detail}
              </p>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {techTags.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] tracking-[0.12em] uppercase px-2.5 py-0.5 border border-[#d3ac64]/30 bg-[#120e0a]/55 backdrop-blur-[2px] text-[#efe5d0]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions & Verified Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#d3ac64]/20">
            <Link
              href={`/projects/${project.slug}`}
              className="group/btn gallery-btn-secondary inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] px-4 py-2 rounded-[1px] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
            >
              <span>Read Case Study</span>
              <span
                className="text-[#d3ac64] transition-transform duration-200 group-hover/btn:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-4">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-[#f5efe3] hover:text-[#d3ac64] transition-colors border-b border-[#d3ac64] pb-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
                >
                  Live Demo ↗
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-[#e6dcc8] hover:text-[#f5efe3] transition-colors border-b border-[#d3ac64]/40 hover:border-[#d3ac64] pb-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
                >
                  GitHub ↗
                </a>
              )}
              {project.links.docs && (
                <a
                  href={project.links.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-[#e6dcc8] hover:text-[#f5efe3] transition-colors border-b border-[#d3ac64]/40 hover:border-[#d3ac64] pb-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
                >
                  API Docs ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DiscoverySection() {
  const chapter = exhibitionChapters[3];
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const flagshipProject =
    projectsData.find((p) => p.isFlagship) || projectsData[0];
  const supportingProjects = projectsData.filter(
    (p) => p.id !== flagshipProject.id
  );

  const activeFocusedProject =
    focusedIndex !== null ? projectsData[focusedIndex] : null;

  return (
    <section
      id={chapter.id}
      data-exhibition-index={chapter.index}
      aria-labelledby="discovery-heading"
      className="relative z-10 w-full min-h-[100svh] px-6 sm:px-10 xl:pr-20 py-28 sm:py-32 overflow-hidden scroll-mt-16"
    >
      {/* Legacy #projects anchor alias */}
      <span id="projects" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full space-y-10 sm:space-y-14">
        {/* Open Fresco Crown: Header floats cleanly with zero dark box walls so Raphael's dome shines */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4 pb-8 sm:pb-14">
          <Reveal>
            <div
              className="space-y-4 max-w-2xl p-2 sm:p-4 rounded-sm"
              style={{
                background:
                  "radial-gradient(ellipse at 25% 50%, rgba(14, 11, 8, 0.62) 0%, transparent 82%)",
              }}
            >
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="text-[#d3ac64] text-[10px] leading-none"
                  aria-hidden="true"
                >
                  ◆
                </span>
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#d3ac64] drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  {chapter.number} — {chapter.title}
                </span>
                <span className="w-6 h-px bg-[#d3ac64]/45" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#f5efe3]/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  {chapter.roleLabel}
                </span>
              </div>

              <h2
                id="discovery-heading"
                className="font-serif font-semibold text-4xl sm:text-5xl md:text-[58px] tracking-tight text-[#f5efe3] leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]"
              >
                Systems, Safeguards &amp; Applied Intelligence
              </h2>

              <div
                className="h-px w-28 bg-gradient-to-r from-[#d3ac64]/85 to-transparent"
                aria-hidden="true"
              />

              <p className="text-sm sm:text-base text-[#efe5d0] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                Three flagship engineering works—from autonomous incident reasoning and parental checkout safeguards to calibrated climate forecasting.
              </p>
            </div>
          </Reveal>

          {/* Interactive Folio Switcher directly on canvas */}
          <Reveal delayMs={120}>
            <div
              role="tablist"
              aria-label="Select project folio view"
              className="flex flex-wrap items-center gap-5 border-b border-[#d3ac64]/28 pb-2.5 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={focusedIndex === null}
                onClick={() => setFocusedIndex(null)}
                className={`font-mono text-[11px] uppercase tracking-[0.16em] pb-2.5 -mb-[11px] transition-colors cursor-pointer border-b-2 inline-flex items-center gap-1.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64] ${
                  focusedIndex === null
                    ? "text-[#f5efe3] border-[#d3ac64]"
                    : "text-[#e6dcc8]/75 border-transparent hover:text-[#f5efe3]"
                }`}
              >
                {focusedIndex === null && (
                  <span className="text-[#d3ac64] text-[8px]" aria-hidden="true">
                    ◆
                  </span>
                )}
                <span>All Folios</span>
              </button>

              {projectsData.map((project, idx) => {
                const isActive = focusedIndex === idx;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFocusedIndex(idx)}
                    className={`font-mono text-[11px] uppercase tracking-[0.16em] pb-2.5 -mb-[11px] transition-colors cursor-pointer border-b-2 inline-flex items-center gap-1.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64] ${
                      isActive
                        ? "text-[#f5efe3] border-[#d3ac64]"
                        : "text-[#e6dcc8]/75 border-transparent hover:text-[#f5efe3]"
                    }`}
                  >
                    {isActive && (
                      <span className="text-[#d3ac64] text-[8px]" aria-hidden="true">
                        ◆
                      </span>
                    )}
                    <span>
                      {ROMAN_NUMERALS[idx]} · {project.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Exhibition Content: Focused Spotlight Stage OR Blended Open Folios */}
        {activeFocusedProject !== null && focusedIndex !== null ? (
          <div key={activeFocusedProject.id} className="folio-transition space-y-6">
            {activeFocusedProject.isFlagship ? (
              <FlagshipFolio project={activeFocusedProject} />
            ) : (
              <SupportingFolio
                project={activeFocusedProject}
                roman={ROMAN_NUMERALS[focusedIndex]}
                reverseVisual={focusedIndex === 2}
              />
            )}

            {/* Previous / Next Folio Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-4 border-y border-[#d3ac64]/25 font-mono text-[11px] uppercase tracking-[0.16em]">
              <button
                type="button"
                onClick={() =>
                  setFocusedIndex(
                    (focusedIndex - 1 + projectsData.length) %
                      projectsData.length
                  )
                }
                className="gallery-btn-secondary px-4 py-2 rounded-[1px] cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                <span>← Previous Folio</span>
              </button>
              <button
                type="button"
                onClick={() => setFocusedIndex(null)}
                className="text-[#d3ac64] hover:text-[#f5efe3] transition-colors cursor-pointer drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]"
              >
                View Complete Sequence
              </button>
              <button
                type="button"
                onClick={() =>
                  setFocusedIndex((focusedIndex + 1) % projectsData.length)
                }
                className="gallery-btn-secondary px-4 py-2 rounded-[1px] cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                <span>Next Folio →</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-14 sm:space-y-20">
            {/* Folio I: SentinelAI (Monumental Flagship) */}
            <Reveal delayMs={80}>
              <FlagshipFolio project={flagshipProject} />
            </Reveal>

            {/* Folios II & III: Alternating Supporting Spreads with open fresco breathing room */}
            {supportingProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={100 + idx * 80}>
                <SupportingFolio
                  project={project}
                  roman={ROMAN_NUMERALS[idx + 1] || `${idx + 2}`}
                  reverseVisual={idx % 2 === 1}
                />
              </Reveal>
            ))}
          </div>
        )}

        {/* Plate IV Plaque */}
        <div className="flex justify-end pt-4">
          <Reveal delayMs={160}>
            <div className="flex items-center justify-between sm:justify-end gap-6 px-4 py-3 bg-[#120e0a]/55 backdrop-blur-xs border border-[#d3ac64]/25">
              <div className="sm:text-right">
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#d3ac64]">
                  Plate {chapter.roman} · {chapter.painting.year}
                </p>
                <p className="font-serif italic text-sm text-[#f5efe3]">
                  {chapter.painting.title}
                </p>
              </div>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#e6dcc8]/85">
                {chapter.painting.artist}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
