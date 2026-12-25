"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { exhibitionChapters } from "@/data/exhibition";
import { projectsData, Project } from "@/data/projects";
import { ProjectImagePlaceholder } from "@/components/projects/ProjectImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";

const ROMAN_NUMERALS = ["I", "II", "III"] as const;
const STEP_COOLDOWN_MS = 560;

function getTopTechTags(project: Project, limit: number): string[] {
  return [
    ...(project.technologyStack.aiMl || []),
    ...(project.technologyStack.backend || []),
    ...(project.technologyStack.frontend || []),
    ...(project.technologyStack.database || []),
  ].slice(0, limit);
}

function PinnedProjectSpread({
  project,
  roman,
  isActive,
}: {
  project: Project;
  roman: string;
  isActive: boolean;
}) {
  const isFlagship = Boolean(project.isFlagship);
  const techTags = getTopTechTags(project, 4);
  const reverseVisual = roman === "III";

  return (
    <article
      aria-hidden={!isActive}
      className="group relative w-full py-3 xl:py-4 border-t border-[#d3ac64]/28 space-y-4"
    >
      {/* Feathered backdrop strictly behind editorial content */}
      <div
        className="absolute inset-0 -mx-4 sm:-mx-6 rounded-sm pointer-events-none"
        style={{
          background: reverseVisual
            ? "radial-gradient(ellipse at 74% 50%, rgba(14, 11, 8, 0.78) 0%, rgba(14, 11, 8, 0.45) 52%, transparent 88%)"
            : "radial-gradient(ellipse at 32% 50%, rgba(14, 11, 8, 0.78) 0%, rgba(14, 11, 8, 0.45) 52%, transparent 88%)",
        }}
        aria-hidden="true"
      />

      {/* Top Meta Line */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="text-[#d3ac64] text-[10px]" aria-hidden="true">
            ◆
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d3ac64] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
            {isFlagship
              ? `Folio ${roman} · Flagship Commission`
              : `Folio ${roman} · Engineering Case Study`}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5efe3]/80 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
          {project.category}
        </span>
      </div>

      {/* Balanced 12-Col Spread */}
      <div className="relative z-10 grid grid-cols-12 gap-8 xl:gap-10 items-center">
        <div className={`col-span-5 xl:col-span-6 ${reverseVisual ? "order-1" : "order-2"}`}>
          <Link
            href={`/projects/${project.slug}`}
            tabIndex={isActive ? 0 : -1}
            className="block focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
            aria-label={`Inspect ${project.title} case study`}
          >
            <ProjectImagePlaceholder
              title={project.title}
              category={project.category}
              src={project.screenshot?.src}
              alt={project.screenshot?.alt || `${project.title} Interface`}
              caption={project.screenshot?.caption}
              className="[&_img]:max-h-[220px] xl:[&_img]:max-h-[265px] [&_img]:w-auto [&_img]:mx-auto"
            />
          </Link>
        </div>

        <div
          className={`col-span-7 xl:col-span-6 flex flex-col justify-between space-y-3.5 ${
            reverseVisual ? "order-2" : "order-1"
          }`}
        >
          <div className="space-y-2">
            <h3 className="font-serif font-semibold text-3xl xl:text-[40px] tracking-tight text-[#f5efe3] leading-[1.04] drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)]">
              <Link
                href={`/projects/${project.slug}`}
                tabIndex={isActive ? 0 : -1}
                className="hover:text-[#d3ac64] transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                {project.title}
              </Link>
            </h3>

            <p className="font-serif italic text-base xl:text-[17px] text-[#efe5d0] leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {project.subtitle}
            </p>

            <div
              className="h-px w-20 bg-gradient-to-r from-[#d3ac64]/85 to-transparent"
              aria-hidden="true"
            />

            <p className="text-sm text-[#e6dcc8] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] line-clamp-3">
              {project.shortDescription}
            </p>
          </div>

          {/* Metrics (Monsoon) or Primary Architecture Highlight */}
          {project.metrics && project.metrics.length > 0 ? (
            <div className="grid grid-cols-4 gap-2.5">
              {project.metrics.map((m) => (
                <div
                  key={m.value}
                  className="p-2 bg-[#120e0a]/60 backdrop-blur-[2px] border border-[#d3ac64]/30"
                >
                  <div className="font-serif text-lg font-semibold text-[#d3ac64] leading-none">
                    {m.metric}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[#f5efe3] mt-1">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            project.architectureHighlights[0] && (
              <div className="pl-3.5 border-l border-[#d3ac64]/55 space-y-0.5 bg-gradient-to-r from-[#0e0b08]/55 to-transparent py-1 pr-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d3ac64] block">
                  01 · {project.architectureHighlights[0].label}
                </span>
                <p className="text-xs text-[#e6dcc8]/90 font-light leading-relaxed line-clamp-2">
                  {project.architectureHighlights[0].detail}
                </p>
              </div>
            )
          )}

          {/* Concise Tech Stack Tags */}
          <div className="flex flex-wrap gap-2">
            {techTags.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 border border-[#d3ac64]/30 bg-[#120e0a]/55 backdrop-blur-[2px] text-[#efe5d0]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3.5 pt-3 border-t border-[#d3ac64]/20">
            <Link
              href={`/projects/${project.slug}`}
              tabIndex={isActive ? 0 : -1}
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

            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isActive ? 0 : -1}
                className="gallery-btn-secondary font-mono text-[11px] uppercase tracking-[0.14em] px-3.5 py-2.5 rounded-[1px]"
              >
                <span>Live Demo ↗</span>
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isActive ? 0 : -1}
                className="gallery-btn-secondary font-mono text-[11px] uppercase tracking-[0.14em] px-3.5 py-2.5 rounded-[1px]"
              >
                <span>GitHub ↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function FlagshipFolio({ project }: { project: Project }) {
  const techTags = getTopTechTags(project, 7);

  return (
    <article className="group relative py-10 sm:py-14 border-t border-[#d3ac64]/30 space-y-10">
      <div
        className="absolute inset-0 -mx-4 sm:-mx-8 rounded-sm pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 72% 45%, rgba(14, 11, 8, 0.76) 0%, rgba(14, 11, 8, 0.48) 52%, transparent 88%)",
        }}
        aria-hidden="true"
      />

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

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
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
      <div
        className="absolute inset-0 -mx-4 sm:-mx-8 rounded-sm pointer-events-none"
        style={{
          background: reverseVisual
            ? "radial-gradient(ellipse at 74% 50%, rgba(14, 11, 8, 0.78) 0%, rgba(14, 11, 8, 0.45) 50%, transparent 86%)"
            : "radial-gradient(ellipse at 26% 50%, rgba(14, 11, 8, 0.78) 0%, rgba(14, 11, 8, 0.45) 50%, transparent 86%)",
        }}
        aria-hidden="true"
      />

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

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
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
  const [showAllStacked, setShowAllStacked] = useState(false);
  const [activePinnedIndex, setActivePinnedIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const activePinnedRef = useRef(0);
  const isSteppingRef = useRef(false);
  const cooldownTimerRef = useRef<number | null>(null);

  const flagshipProject =
    projectsData.find((p) => p.isFlagship) || projectsData[0];
  const supportingProjects = projectsData.filter(
    (p) => p.id !== flagshipProject.id
  );

  const usePinnedExperience =
    !showAllStacked && !prefersReducedMotion && isDesktop;

  const syncProjectIndex = useCallback((nextIndex: number) => {
    const clamped = Math.max(0, Math.min(projectsData.length - 1, nextIndex));
    const prev = activePinnedRef.current;
    if (clamped === prev) return;
    setDirection(clamped > prev ? 1 : -1);
    activePinnedRef.current = clamped;
    setActivePinnedIndex(clamped);
  }, []);

  const scrollToProjectStop = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(projectsData.length - 1, targetIndex));
      syncProjectIndex(clamped);

      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(0, section.offsetHeight - window.innerHeight);
      const targetProgress =
        projectsData.length > 1 ? clamped / (projectsData.length - 1) : 0;

      window.scrollTo({
        top: sectionTop + targetProgress * scrollable,
        behavior: "smooth",
      });
    },
    [syncProjectIndex]
  );

  const triggerTimedLock = useCallback((durationMs: number) => {
    isSteppingRef.current = true;
    if (cooldownTimerRef.current !== null) {
      window.clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = window.setTimeout(() => {
      isSteppingRef.current = false;
      cooldownTimerRef.current = null;
    }, durationMs);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const syncEnv = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setIsDesktop(desktopQuery.matches);
    };

    syncEnv();
    motionQuery.addEventListener("change", syncEnv);
    desktopQuery.addEventListener("change", syncEnv);

    return () => {
      motionQuery.removeEventListener("change", syncEnv);
      desktopQuery.removeEventListener("change", syncEnv);
    };
  }, []);

  // Sync active project when user drags scrollbar or navigates via keyboard/anchors
  useEffect(() => {
    if (!usePinnedExperience) return;

    const handleScrollSync = () => {
      if (isSteppingRef.current) return;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const nextIndex =
        progress < 0.33 ? 0 : progress < 0.67 ? 1 : 2;
      syncProjectIndex(nextIndex);
    };

    window.addEventListener("scroll", handleScrollSync, { passive: true });
    handleScrollSync();
    return () => window.removeEventListener("scroll", handleScrollSync);
  }, [usePinnedExperience, syncProjectIndex]);

  // Mandatory 1-scroll-per-project capture inside the 300vh sticky Projects track
  useEffect(() => {
    if (!usePinnedExperience) return;

    const handleWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      if (Math.abs(e.deltaY) < 6) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;
      const current = activePinnedRef.current;

      // Arriving from Workshop: catch entry so user cannot overshoot Project I
      if (scrollingDown && rect.top > 12 && rect.top <= vh * 0.55) {
        e.preventDefault();
        if (!isSteppingRef.current) {
          triggerTimedLock(480);
          scrollToProjectStop(0);
        }
        return;
      }

      // Arriving from Academy: catch entry so user lands on Project III first
      if (
        scrollingUp &&
        rect.bottom < vh - 12 &&
        rect.bottom >= vh * 0.45
      ) {
        e.preventDefault();
        if (!isSteppingRef.current) {
          triggerTimedLock(480);
          scrollToProjectStop(projectsData.length - 1);
        }
        return;
      }

      // Inside sticky track: enforce 1 scroll step per project before releasing
      const insidePinnedRange = rect.top <= 12 && rect.bottom >= vh - 12;
      if (!insidePinnedRange) return;

      if (scrollingDown && current < projectsData.length - 1) {
        e.preventDefault();
        if (!isSteppingRef.current) {
          triggerTimedLock(STEP_COOLDOWN_MS);
          scrollToProjectStop(current + 1);
        }
        return;
      }

      if (scrollingUp && current > 0) {
        e.preventDefault();
        if (!isSteppingRef.current) {
          triggerTimedLock(STEP_COOLDOWN_MS);
          scrollToProjectStop(current - 1);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (cooldownTimerRef.current !== null) {
        window.clearTimeout(cooldownTimerRef.current);
      }
    };
  }, [usePinnedExperience, scrollToProjectStop, triggerTimedLock]);

  const activeFocusedProject =
    focusedIndex !== null ? projectsData[focusedIndex] : null;

  const progressPercent = ((activePinnedIndex + 1) / projectsData.length) * 100;

  return (
    <section
      ref={sectionRef}
      id={chapter.id}
      data-exhibition-index={chapter.index}
      aria-labelledby="discovery-heading"
      className={`relative z-10 w-full min-h-[100svh] px-6 sm:px-10 xl:pr-20 overflow-x-clip scroll-mt-0 ${
        usePinnedExperience ? "lg:min-h-[300vh]" : "py-24 sm:py-28"
      }`}
    >
      {/* Legacy #projects anchor alias */}
      <span id="projects" className="sr-only" aria-hidden="true" />

      {/* DESKTOP 1-SCROLL PINNED STAGE — Strictly across the 3 projects */}
      {usePinnedExperience && (
        <div className="hidden lg:flex sticky top-0 h-[100svh] pt-20 pb-6 max-w-7xl mx-auto w-full flex-col justify-between gap-4">
          {/* Top Header + 3-Project Switcher with generous bottom gap */}
          <div className="shrink-0 flex items-end justify-between gap-8 pb-4 border-b border-[#d3ac64]/24 relative">
            <div className="space-y-1.5 max-w-xl">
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
                className="font-serif font-semibold text-2xl xl:text-[32px] tracking-tight text-[#f5efe3] leading-[1.1] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]"
              >
                Systems, Safeguards &amp; Applied Intelligence
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Switch between projects"
              className="flex items-center gap-3 shrink-0"
            >
              {projectsData.map((project, idx) => {
                const isActive = activePinnedIndex === idx;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => scrollToProjectStop(idx)}
                    className={`gallery-btn-wipe font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 pt-1.5 pb-2.5 -mb-[17px] rounded-t-[1px] cursor-pointer border-b-2 inline-flex items-center gap-1.5 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64] ${
                      isActive
                        ? "text-[#f5efe3] border-[#d3ac64]"
                        : "text-[#e6dcc8]/75 border-transparent"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="text-[#d3ac64] text-[8px]"
                        aria-hidden="true"
                      >
                        ◆
                      </span>
                    )}
                    <span>
                      {ROMAN_NUMERALS[idx]} · {project.title}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setShowAllStacked(true)}
                className="gallery-btn-wipe ml-2 font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 border border-[#d3ac64]/28 rounded-[1px] text-[#e6dcc8]/85 cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                <span>All Stacked</span>
              </button>
            </div>

            {/* Progress hairline across Projects I -> II -> III */}
            <div
              className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#d3ac64]/12 pointer-events-none"
              aria-hidden="true"
            >
              <div
                className="h-full bg-gradient-to-r from-[#d3ac64]/70 via-[#e8c678] to-[#d3ac64] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ width: `${progressPercent.toFixed(2)}%` }}
              />
            </div>
          </div>

          {/* Card Stack Stage: GPU-composited transitions between the 3 projects */}
          <div className="relative flex-1 min-h-0 flex items-center my-2">
            {projectsData.map((project, idx) => {
              const isCurrent = activePinnedIndex === idx;
              const isBefore = idx < activePinnedIndex;

              let transform = "translate3d(0, 0, 0) scale(1)";
              if (!isCurrent) {
                if (isBefore) {
                  transform = "translate3d(0, -28px, 0) scale(0.95)";
                } else {
                  transform =
                    direction === 1
                      ? "translate3d(0, 32px, 0) scale(0.96)"
                      : "translate3d(0, 28px, 0) scale(0.96)";
                }
              }

              return (
                <div
                  key={project.id}
                  style={{
                    opacity: isCurrent ? 1 : 0,
                    transform,
                    willChange: "transform, opacity",
                    transition:
                      "transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                    pointerEvents: isCurrent ? "auto" : "none",
                    zIndex: isCurrent ? 20 : 10,
                  }}
                  className="absolute inset-0 flex items-center"
                >
                  <PinnedProjectSpread
                    project={project}
                    roman={ROMAN_NUMERALS[idx]}
                    isActive={isCurrent}
                  />
                </div>
              );
            })}
          </div>

          {/* Bottom Controls Bar — Padded on right to leave Ask AI unobstructed */}
          <div className="shrink-0 flex items-center justify-between gap-4 pt-3 border-t border-[#d3ac64]/22 lg:pr-36">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
              <button
                type="button"
                disabled={activePinnedIndex === 0}
                onClick={() => scrollToProjectStop(activePinnedIndex - 1)}
                className="gallery-btn-secondary px-3.5 py-1.5 rounded-[1px] disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                <span>← Prev</span>
              </button>

              <span className="text-[#e6dcc8]/85 px-2">
                Folio 0{activePinnedIndex + 1} / 0{projectsData.length} ·{" "}
                {activePinnedIndex < projectsData.length - 1
                  ? "Scroll once for next"
                  : "Scroll to continue"}
              </span>

              <button
                type="button"
                disabled={activePinnedIndex === projectsData.length - 1}
                onClick={() => scrollToProjectStop(activePinnedIndex + 1)}
                className="gallery-btn-secondary px-3.5 py-1.5 rounded-[1px] disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                <span>Next →</span>
              </button>
            </div>

            <div className="flex items-center gap-3 px-3.5 py-1.5 bg-[#120e0a]/55 backdrop-blur-xs border border-[#d3ac64]/25">
              <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#d3ac64]">
                Plate {chapter.roman}
              </span>
              <span className="font-serif italic text-xs text-[#f5efe3]">
                {chapter.painting.title}
              </span>
              <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#e6dcc8]/80 hidden xl:inline">
                {chapter.painting.artist}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* STANDARD STACKED / MOBILE / REDUCED-MOTION VIEW */}
      <div
        className={`max-w-7xl mx-auto w-full space-y-10 sm:space-y-14 ${
          usePinnedExperience ? "lg:hidden" : ""
        }`}
      >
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
                id={usePinnedExperience ? undefined : "discovery-heading"}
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
                className={`gallery-btn-wipe font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 pt-1.5 pb-2.5 -mb-[11px] rounded-t-[1px] cursor-pointer border-b-2 inline-flex items-center gap-1.5 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64] ${
                  focusedIndex === null
                    ? "text-[#f5efe3] border-[#d3ac64]"
                    : "text-[#e6dcc8]/75 border-transparent"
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
                    className={`gallery-btn-wipe font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 pt-1.5 pb-2.5 -mb-[11px] rounded-t-[1px] cursor-pointer border-b-2 inline-flex items-center gap-1.5 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64] ${
                      isActive
                        ? "text-[#f5efe3] border-[#d3ac64]"
                        : "text-[#e6dcc8]/75 border-transparent"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="text-[#d3ac64] text-[8px]"
                        aria-hidden="true"
                      >
                        ◆
                      </span>
                    )}
                    <span>
                      {ROMAN_NUMERALS[idx]} · {project.title}
                    </span>
                  </button>
                );
              })}

              {showAllStacked && !prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => {
                    setFocusedIndex(null);
                    setShowAllStacked(false);
                  }}
                  className="hidden lg:inline-flex gallery-btn-wipe font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-[#d3ac64]/35 rounded-[1px] text-[#d3ac64] cursor-pointer"
                >
                  <span>Pinned Scroll</span>
                </button>
              )}
            </div>
          </Reveal>
        </div>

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
                className="gallery-btn-secondary px-4 py-2 rounded-[1px] text-[#d3ac64] cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
              >
                <span>View Complete Sequence</span>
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
            <Reveal delayMs={80}>
              <FlagshipFolio project={flagshipProject} />
            </Reveal>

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
