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
    <article className="group bg-[#15120d]/84 backdrop-blur-sm border border-[#d3ac64]/30 border-t-2 border-t-[#d3ac64]/75 p-6 sm:p-10 lg:p-12 shadow-[0_24px_64px_rgba(0,0,0,0.55)] space-y-10">
      {/* Top Curatorial Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#d3ac64]/20">
        <div className="flex items-center gap-3">
          <span className="text-[#d3ac64] text-[10px]" aria-hidden="true">
            ◆
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#d3ac64]">
            Folio I · Flagship Commission
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#cbbfa9]/80">
          {project.category}
        </span>
      </div>

      {/* Main Monumental Asymmetric Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Visual Plate (7 cols) */}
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

        {/* Editorial Details (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[54px] tracking-tight text-[#f5efe3] leading-[1.02]">
              <Link
                href={`/projects/${project.slug}`}
                className="hover:text-[#d3ac64] transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                {project.title}
              </Link>
            </h3>

            <p className="font-serif italic text-lg sm:text-xl text-[#e5dbc6] leading-snug">
              {project.subtitle}
            </p>

            <div
              className="h-px w-20 bg-gradient-to-r from-[#d3ac64]/75 to-transparent"
              aria-hidden="true"
            />

            <p className="text-sm sm:text-[15px] text-[#cbbfa9] font-light leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {techTags.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[#d3ac64]/25 bg-[#0f0c09]/75 text-[#e5dbc6]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-[#d3ac64]/15">
            <Link
              href={`/projects/${project.slug}`}
              className="group/cta font-mono text-xs uppercase tracking-[0.18em] px-5 py-2.5 bg-[#d3ac64] text-[#14110c] font-medium hover:bg-[#f5efe3] transition-colors inline-flex items-center gap-2 rounded-[1px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#f5efe3]"
            >
              <span>Inspect Case Study</span>
              <span
                className="transition-transform duration-200 group-hover/cta:translate-x-0.5"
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
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#cbbfa9] hover:text-[#d3ac64] transition-colors border-b border-[#d3ac64]/30 pb-0.5"
              >
                GitHub ↗
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#f5efe3] hover:text-[#d3ac64] transition-colors border-b border-[#d3ac64] pb-0.5"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Architectural Highlights Footer Strip */}
      {project.architectureHighlights.length > 0 && (
        <div className="pt-8 border-t border-[#d3ac64]/18 grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.architectureHighlights.map((highlight, idx) => (
            <div
              key={highlight.label}
              className="pl-4 border-l border-[#d3ac64]/40 space-y-1.5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d3ac64] block">
                0{idx + 1} · {highlight.label}
              </span>
              <p className="text-xs sm:text-[13px] text-[#cbbfa9]/85 font-light leading-relaxed">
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
    <article className="group bg-[#15120d]/82 backdrop-blur-sm border border-[#d3ac64]/22 p-6 sm:p-9 shadow-[0_18px_50px_rgba(0,0,0,0.45)] hover:border-[#d3ac64]/45 transition-colors duration-300 space-y-8">
      {/* Top Metadata Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#d3ac64]/15">
        <div className="flex items-center gap-2.5">
          <span className="text-[#d3ac64] text-[9px]" aria-hidden="true">
            ◆
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d3ac64]">
            Folio {roman}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#cbbfa9]/75">
          {project.category}
        </span>
      </div>

      {/* Asymmetric 12-Col Spread (alternates image left vs right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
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
            <h3 className="font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-[#f5efe3] leading-[1.08]">
              <Link
                href={`/projects/${project.slug}`}
                className="hover:text-[#d3ac64] transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                {project.title}
              </Link>
            </h3>
            <p className="font-serif italic text-base sm:text-lg text-[#e5dbc6]/90 leading-snug">
              {project.subtitle}
            </p>
          </div>

          <div
            className="h-px w-16 bg-gradient-to-r from-[#d3ac64]/70 to-transparent"
            aria-hidden="true"
          />

          <p className="text-sm text-[#cbbfa9] font-light leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Reported Metrics (e.g., Monsoon calibration scores) */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              {project.metrics.map((m) => (
                <div
                  key={m.value}
                  className="p-2.5 bg-[#0f0c09]/80 border border-[#d3ac64]/20"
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
            <div className="pl-3.5 border-l border-[#d3ac64]/40 space-y-0.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d3ac64] block">
                {project.architectureHighlights[0].label}
              </span>
              <p className="text-xs text-[#cbbfa9]/80 font-light leading-relaxed">
                {project.architectureHighlights[0].detail}
              </p>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {techTags.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 border border-[#d3ac64]/22 bg-[#0f0c09]/70 text-[#cbbfa9]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions & Verified Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#d3ac64]/15">
            <Link
              href={`/projects/${project.slug}`}
              className="group/btn inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f5efe3] hover:text-[#d3ac64] transition-colors py-1 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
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
                  className="font-mono text-xs uppercase tracking-[0.14em] text-[#f5efe3] hover:text-[#d3ac64] transition-colors border-b border-[#d3ac64] pb-0.5"
                >
                  Live Demo ↗
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-[#cbbfa9] hover:text-[#f5efe3] transition-colors border-b border-[#d3ac64]/35 hover:border-[#d3ac64] pb-0.5"
                >
                  GitHub ↗
                </a>
              )}
              {project.links.docs && (
                <a
                  href={project.links.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-[#cbbfa9] hover:text-[#f5efe3] transition-colors border-b border-[#d3ac64]/35 hover:border-[#d3ac64] pb-0.5"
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

      <div className="max-w-7xl mx-auto w-full space-y-12 sm:space-y-14">
        {/* Renaissance Exhibition Header & Folio Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 bg-[#15120d]/78 backdrop-blur-sm border border-[#d3ac64]/20 p-6 sm:p-8 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
          <Reveal>
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="text-[#d3ac64] text-[10px] leading-none"
                  aria-hidden="true"
                >
                  ◆
                </span>
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#d3ac64]">
                  {chapter.number} — {chapter.title}
                </span>
                <span className="w-6 h-px bg-[#d3ac64]/35" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#cbbfa9]/80">
                  {chapter.roleLabel}
                </span>
              </div>

              <h2
                id="discovery-heading"
                className="font-serif font-semibold text-4xl sm:text-5xl md:text-[54px] tracking-tight text-[#f5efe3] leading-[1.04]"
              >
                Systems, Safeguards &amp; Applied Intelligence
              </h2>

              <div
                className="h-px w-28 bg-gradient-to-r from-[#d3ac64]/75 to-transparent"
                aria-hidden="true"
              />

              <p className="text-sm sm:text-base text-[#cbbfa9] font-light leading-relaxed">
                Three flagship engineering works—from autonomous incident reasoning and parental checkout safeguards to calibrated climate forecasting.
              </p>
            </div>
          </Reveal>

          {/* Interactive Folio Switcher for smooth transitions between projects */}
          <Reveal delayMs={120}>
            <div
              role="tablist"
              aria-label="Select project folio view"
              className="flex flex-wrap items-center gap-4 border-b border-[#d3ac64]/20 pb-2 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={focusedIndex === null}
                onClick={() => setFocusedIndex(null)}
                className={`font-mono text-[11px] uppercase tracking-[0.16em] pb-2 -mb-[9px] transition-colors cursor-pointer border-b-2 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64] ${
                  focusedIndex === null
                    ? "text-[#f5efe3] border-[#d3ac64]"
                    : "text-[#cbbfa9]/65 border-transparent hover:text-[#f5efe3]"
                }`}
              >
                All Folios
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
                    className={`font-mono text-[11px] uppercase tracking-[0.16em] pb-2 -mb-[9px] transition-colors cursor-pointer border-b-2 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64] ${
                      isActive
                        ? "text-[#f5efe3] border-[#d3ac64]"
                        : "text-[#cbbfa9]/65 border-transparent hover:text-[#f5efe3]"
                    }`}
                  >
                    {ROMAN_NUMERALS[idx]} · {project.title}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Exhibition Content: Focused Spotlight Stage OR Monumental Full Sequence */}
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
            <div className="flex items-center justify-between px-4 py-3 bg-[#15120d]/72 border border-[#d3ac64]/18 font-mono text-[11px] uppercase tracking-[0.16em]">
              <button
                type="button"
                onClick={() =>
                  setFocusedIndex(
                    (focusedIndex - 1 + projectsData.length) %
                      projectsData.length
                  )
                }
                className="text-[#cbbfa9] hover:text-[#d3ac64] transition-colors cursor-pointer"
              >
                ← Previous Folio
              </button>
              <button
                type="button"
                onClick={() => setFocusedIndex(null)}
                className="text-[#d3ac64] hover:text-[#f5efe3] transition-colors cursor-pointer"
              >
                View Complete Sequence
              </button>
              <button
                type="button"
                onClick={() =>
                  setFocusedIndex((focusedIndex + 1) % projectsData.length)
                }
                className="text-[#cbbfa9] hover:text-[#d3ac64] transition-colors cursor-pointer"
              >
                Next Folio →
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Folio I: SentinelAI (Monumental Flagship) */}
            <Reveal delayMs={80}>
              <FlagshipFolio project={flagshipProject} />
            </Reveal>

            {/* Folios II & III: Alternating Supporting Spreads */}
            {supportingProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={120 + idx * 80}>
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
        <div className="flex justify-end">
          <Reveal delayMs={180}>
            <div className="flex items-center justify-between sm:justify-end gap-6 p-4 bg-[#15120d]/74 backdrop-blur-xs border border-[#d3ac64]/18">
              <div className="sm:text-right">
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#d3ac64]">
                  Plate {chapter.roman} · {chapter.painting.year}
                </p>
                <p className="font-serif italic text-sm text-[#f5efe3]">
                  {chapter.painting.title}
                </p>
              </div>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#cbbfa9]/80">
                {chapter.painting.artist}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
