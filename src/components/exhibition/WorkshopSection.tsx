"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { exhibitionChapters } from "@/data/exhibition";
import {
  skillsInventory,
  currentlyExploring,
  TechCategory,
  TechItem,
  TechStatus,
} from "@/data/skills";
import { projectsData } from "@/data/projects";
import { TechIcon } from "@/components/skills/TechIcon";
import { Reveal } from "@/components/ui/Reveal";

interface AnchorRect {
  top: number;
  bottom: number;
  left: number;
  width: number;
  viewportWidth: number;
  viewportHeight: number;
}

interface ActiveSkillCard {
  key: string;
  categoryId: string;
  name: string;
  categoryLabel: string;
  status: TechStatus;
  projectAssociation?: string;
  summary: string;
  hasIcon: boolean;
  anchorRect: AnchorRect;
}

const PROJECT_SLUGS_BY_TITLE = new Map(
  projectsData.map((project) => [project.title.toLowerCase(), project.slug])
);

const STATUS_BADGE: Record<TechStatus, { label: string; glyph: string }> = {
  demonstrated: { label: "Project Proven", glyph: "◆" },
  applied: { label: "Applied & Studied", glyph: "◇" },
  exploring: { label: "Active Study", glyph: "○" },
};

function getLinkedProjects(projectAssociation?: string): Array<{
  label: string;
  slug: string | null;
}> {
  if (!projectAssociation) return [];
  return projectAssociation
    .split("·")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((label) => ({
      label,
      slug: PROJECT_SLUGS_BY_TITLE.get(label.toLowerCase()) ?? null,
    }));
}

export function WorkshopSection() {
  const chapter = exhibitionChapters[2];
  const [selectedFilter, setSelectedFilter] = useState<"all" | TechStatus>("all");
  const [activeSkill, setActiveSkill] = useState<ActiveSkillCard | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveSkill(null);
    }, 140);
  }, [cancelCloseTimer]);

  const openSkillCard = useCallback(
    (
      el: HTMLElement,
      payload: Omit<ActiveSkillCard, "anchorRect">
    ) => {
      cancelCloseTimer();
      const rect = el.getBoundingClientRect();
      setActiveSkill({
        ...payload,
        anchorRect: {
          top: rect.top,
          bottom: rect.bottom,
          left: rect.left,
          width: rect.width,
          viewportWidth: window.innerWidth,
          viewportHeight: window.innerHeight,
        },
      });
    },
    [cancelCloseTimer]
  );

  // Dismiss floating hover card on scroll, Escape, or outside click
  useEffect(() => {
    if (!activeSkill) return;

    const handleDismiss = () => setActiveSkill(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSkill(null);
    };
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest("[data-workshop-chip]") ||
        target.closest("[data-workshop-hovercard]")
      ) {
        return;
      }
      setActiveSkill(null);
    };

    window.addEventListener("scroll", handleDismiss, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("scroll", handleDismiss);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [activeSkill]);

  useEffect(() => {
    return () => cancelCloseTimer();
  }, [cancelCloseTimer]);

  const filteredCategories = skillsInventory
    .map((category) => ({
      ...category,
      items: category.items.filter((item) =>
        selectedFilter === "all" ? true : item.status === selectedFilter
      ),
    }))
    .filter((category) => category.items.length > 0);

  const primaryCategories = filteredCategories.filter((c) => c.id !== "ai-ml");
  const aiMlCategory = filteredCategories.find((c) => c.id === "ai-ml");
  const hasSpotlight = activeSkill !== null;

  const getChipHandlers = (
    payload: Omit<ActiveSkillCard, "anchorRect">,
    isActive: boolean
  ) => ({
    onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) =>
      openSkillCard(e.currentTarget, payload),
    onMouseLeave: scheduleClose,
    onFocus: (e: React.FocusEvent<HTMLButtonElement>) =>
      openSkillCard(e.currentTarget, payload),
    onBlur: scheduleClose,
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
      if (isActive) {
        setActiveSkill(null);
      } else {
        openSkillCard(e.currentTarget, payload);
      }
    },
  });

  const renderTechChip = (category: TechCategory, tech: TechItem) => {
    const isShipped = tech.status === "demonstrated";
    const skillKey = `${category.id}:${tech.name}`;
    const isActive = activeSkill?.key === skillKey;
    const isDimmed = hasSpotlight && !isActive;

    return (
      <button
        key={tech.name}
        type="button"
        data-workshop-chip
        aria-expanded={isActive}
        {...getChipHandlers(
          {
            key: skillKey,
            categoryId: category.id,
            name: tech.name,
            categoryLabel: `${category.roman} · ${category.title}`,
            status: tech.status,
            projectAssociation: tech.projectAssociation,
            summary: tech.summary,
            hasIcon: true,
          },
          isActive
        )}
        className={`gallery-btn-wipe group inline-flex items-center gap-2 px-3 py-1.5 border rounded-[1px] cursor-pointer transition-all duration-250 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#cca766] ${
          isActive
            ? "opacity-100 scale-[1.03] border-[#cca766]/90 bg-[#1a150f]/80 shadow-[0_0_24px_rgba(204,167,102,0.28)] text-[#f4eee3]"
            : isDimmed
            ? "opacity-30 saturate-50 scale-[0.98] bg-[#120e0a]/45 border-[#cca766]/20 text-[#e5dbc6]"
            : isShipped
            ? "bg-[#120e0a]/62 border-[#cca766]/35 text-[#f4eee3]"
            : "bg-[#120e0a]/42 border-[#e5dbc6]/22 text-[#e5dbc6]"
        }`}
      >
        <span className="text-[#e5dbc6]/85 group-hover:text-[#cca766] transition-colors shrink-0">
          <TechIcon name={tech.name} className="w-4 h-4" />
        </span>
        <span className="font-sans text-xs sm:text-[13px] font-normal tracking-wide">
          {tech.name}
        </span>
        {isShipped && (
          <span
            className="text-[8px] text-[#cca766] leading-none"
            aria-label="Project proven"
          >
            ◆
          </span>
        )}
      </button>
    );
  };

  // Compute viewport-safe position for the Hover Card
  const cardWidth = activeSkill
    ? Math.min(308, activeSkill.anchorRect.viewportWidth - 32)
    : 308;
  const placeBelow = activeSkill ? activeSkill.anchorRect.top < 210 : false;
  const cardLeft = activeSkill
    ? Math.min(
        Math.max(
          activeSkill.anchorRect.left +
            activeSkill.anchorRect.width / 2 -
            cardWidth / 2,
          16
        ),
        activeSkill.anchorRect.viewportWidth - cardWidth - 16
      )
    : 16;

  return (
    <section
      ref={sectionRef}
      id={chapter.id}
      data-exhibition-index={chapter.index}
      aria-labelledby="workshop-heading"
      className="relative z-10 w-full min-h-[100svh] flex flex-col justify-center px-6 sm:px-10 xl:pr-20 py-24 sm:py-28 overflow-hidden scroll-mt-16"
    >
      {/* Legacy #skills anchor alias */}
      <span id="skills" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full space-y-10 sm:space-y-12">
        {/* Open Museum Header & Wing Filter — Zero heavy dark box */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-4">
          <Reveal>
            <div
              className="space-y-3 max-w-2xl p-2 sm:p-4"
              style={{
                background:
                  "radial-gradient(ellipse at 28% 50%, rgba(16, 13, 9, 0.68) 0%, transparent 82%)",
              }}
            >
              <div className="inline-flex items-center gap-2.5">
                <span className="text-[#cca766] text-[10px]" aria-hidden="true">
                  ◆
                </span>
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#cca766] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                  {chapter.number} — {chapter.title}
                </span>
                <span className="w-6 h-px bg-[#cca766]/45" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#f4eee3]/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                  {chapter.roleLabel}
                </span>
              </div>

              <h2
                id="workshop-heading"
                className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[52px] tracking-tight text-[#f4eee3] leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]"
              >
                The Workshop &amp; Curated Stack
              </h2>

              <p className="text-sm text-[#e8dfd0] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                Technologies organized like museum specimens—marked with{" "}
                <span className="text-[#cca766]">◆</span> where shipped in projects.
              </p>
            </div>
          </Reveal>

          {/* Underlined Wing Filter Tabs — Unboxed feathered rail */}
          <Reveal delayMs={100}>
            <div
              role="tablist"
              aria-label="Filter technology exhibits"
              className="flex flex-wrap items-center gap-5 border-b border-[#cca766]/28 pb-2.5 shrink-0"
            >
              {(
                [
                  { id: "all", label: "All" },
                  { id: "demonstrated", label: "Project Proven" },
                  { id: "applied", label: "Applied & Studied" },
                ] as const
              ).map((tab) => {
                const isActive = selectedFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedFilter(tab.id)}
                    className={`gallery-btn-wipe font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 pt-1.5 pb-2.5 -mb-[11px] rounded-t-[1px] cursor-pointer border-b-2 inline-flex items-center gap-1.5 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#cca766] ${
                      isActive
                        ? "text-[#f4eee3] border-[#cca766]"
                        : "text-[#e5dbc6]/75 border-transparent"
                    }`}
                  >
                    {isActive && (
                      <span className="text-[#cca766] text-[8px]" aria-hidden="true">
                        ◆
                      </span>
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Frameless 3x2 Architectural Colonnade (Exhibits I–VI) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8 items-start">
          {primaryCategories.map((category, idx) => {
            const isCategoryFocused = activeSkill?.categoryId === category.id;
            return (
              <Reveal key={category.id} delayMs={60 + idx * 45}>
                <article
                  className={`relative py-5 border-t border-[#cca766]/35 flex flex-col justify-between gap-4 transition-opacity duration-250 ${
                    hasSpotlight && !isCategoryFocused ? "opacity-65" : "opacity-100"
                  }`}
                >
                  <div
                    className="absolute -inset-3 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 45%, rgba(14, 11, 8, 0.72) 0%, rgba(14, 11, 8, 0.42) 60%, transparent 92%)",
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-3.5">
                    <h3 className="font-serif text-xl sm:text-[23px] font-semibold text-[#f4eee3] tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#cca766] mr-2.5 align-middle">
                        {category.roman}
                      </span>
                      {category.title}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((tech) =>
                        renderTechChip(category, tech)
                      )}
                    </div>
                  </div>

                  <p className="relative z-10 text-xs text-[#dfd5c2]/85 font-light leading-snug drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                    {category.caption}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Blended Row: Applied AI/ML + Currently Exploring + Plate III */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
          {/* Applied AI & ML Specimen Strip (5 cols) */}
          {aiMlCategory && (
            <div className="lg:col-span-5">
              <Reveal delayMs={120}>
                <article
                  className={`relative py-5 border-t border-[#cca766]/35 space-y-3.5 transition-opacity duration-250 ${
                    hasSpotlight && activeSkill?.categoryId !== aiMlCategory.id
                      ? "opacity-65"
                      : "opacity-100"
                  }`}
                >
                  <div
                    className="absolute -inset-3 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 50%, rgba(14, 11, 8, 0.72) 0%, rgba(14, 11, 8, 0.40) 60%, transparent 92%)",
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-3.5">
                    <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-[#f4eee3] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#cca766] mr-2.5 align-middle">
                        {aiMlCategory.roman}
                      </span>
                      {aiMlCategory.title}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {aiMlCategory.items.map((tech) =>
                        renderTechChip(aiMlCategory, tech)
                      )}
                    </div>

                    <p className="text-xs text-[#dfd5c2]/85 font-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                      {aiMlCategory.caption}
                    </p>
                  </div>
                </article>
              </Reveal>
            </div>
          )}

          {/* Currently Exploring Study Bench (4 cols) */}
          <div className={aiMlCategory ? "lg:col-span-4" : "lg:col-span-9"}>
            <Reveal delayMs={160}>
              <div
                className={`relative py-5 border-t border-[#cca766]/30 space-y-3.5 transition-opacity duration-250 ${
                  hasSpotlight && activeSkill?.categoryId !== "exploring"
                    ? "opacity-65"
                    : "opacity-100"
                }`}
              >
                <div
                  className="absolute -inset-3 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 50%, rgba(14, 11, 8, 0.72) 0%, rgba(14, 11, 8, 0.40) 60%, transparent 92%)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#cca766] flex items-center gap-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                      <span className="text-[8px]" aria-hidden="true">
                        ◆
                      </span>
                      Currently Exploring
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#e5dbc6]/75">
                      Ongoing Study
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {currentlyExploring.map((item) => {
                      const skillKey = `exploring:${item.name}`;
                      const isActive = activeSkill?.key === skillKey;
                      const isDimmed = hasSpotlight && !isActive;

                      return (
                        <button
                          key={item.name}
                          type="button"
                          data-workshop-chip
                          aria-expanded={isActive}
                          {...getChipHandlers(
                            {
                              key: skillKey,
                              categoryId: "exploring",
                              name: item.name,
                              categoryLabel: `Ongoing Study · ${item.area}`,
                              status: "exploring",
                              summary: item.summary,
                              hasIcon: item.name.startsWith("Docker"),
                            },
                            isActive
                          )}
                          className={`gallery-btn-wipe inline-flex items-center gap-1.5 px-2.5 py-1 border rounded-[1px] text-xs font-light cursor-pointer transition-all duration-250 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#cca766] ${
                            isActive
                              ? "opacity-100 scale-[1.03] border-[#cca766]/90 bg-[#1a150f]/80 text-[#fffaf0] shadow-[0_0_20px_rgba(204,167,102,0.24)]"
                              : isDimmed
                              ? "opacity-30 saturate-50 scale-[0.98] border-[#cca766]/15 bg-[#120e0a]/35 text-[#efe7d8]"
                              : "border-[#cca766]/25 bg-[#120e0a]/50 text-[#efe7d8]"
                          }`}
                        >
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#cca766]">
                            {item.area}
                          </span>
                          <span className="text-[#cca766]/45">·</span>
                          <span>{item.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs text-[#dfd5c2]/80 font-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                    In active study—separated from shipped project experience.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Plate III Plaque (3 cols) */}
          <div className="lg:col-span-3 flex items-end lg:justify-end pt-4">
            <Reveal delayMs={200} className="w-full lg:w-auto">
              <div
                className={`flex items-center justify-between lg:flex-col lg:items-end lg:text-right gap-1.5 px-4 py-3 bg-[#120e0a]/55 backdrop-blur-xs border border-[#cca766]/25 transition-opacity duration-250 ${
                  hasSpotlight ? "opacity-55" : "opacity-100"
                }`}
              >
                <div>
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#cca766]">
                    Plate {chapter.roman} · {chapter.painting.year}
                  </p>
                  <p className="font-serif italic text-sm text-[#f4eee3]">
                    {chapter.painting.title}
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#e5dbc6]/85">
                  {chapter.painting.artist}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Rich Floating Hover Card for Active Skill */}
      {activeSkill && (
        <div
          key={activeSkill.key}
          data-workshop-hovercard
          role="tooltip"
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={scheduleClose}
          style={{
            width: `${cardWidth}px`,
            left: `${cardLeft}px`,
            ...(placeBelow
              ? { top: `${activeSkill.anchorRect.bottom + 10}px` }
              : {
                  bottom: `${
                    activeSkill.anchorRect.viewportHeight -
                    activeSkill.anchorRect.top +
                    10
                  }px`,
                }),
            background:
              "linear-gradient(155deg, rgba(22, 18, 13, 0.78) 0%, rgba(12, 10, 8, 0.86) 60%, rgba(22, 17, 11, 0.76) 100%)",
            boxShadow:
              "0 20px 50px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(204, 167, 102, 0.28)",
          }}
          className="folio-transition fixed z-50 p-4 backdrop-blur-xl border border-[#cca766]/45 rounded-[1px] space-y-3"
        >
          {/* Opposite-corner brass reticle ticks */}
          <span
            className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#cca766]/90"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#cca766]/90"
            aria-hidden="true"
          />

          {/* Meta Header */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#cca766]/20">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#cca766] truncate">
              {activeSkill.categoryLabel}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 border border-[#cca766]/35 bg-[#cca766]/12 text-[#f4eee3] shrink-0 inline-flex items-center gap-1">
              <span className="text-[#cca766] text-[8px]" aria-hidden="true">
                {STATUS_BADGE[activeSkill.status].glyph}
              </span>
              {STATUS_BADGE[activeSkill.status].label}
            </span>
          </div>

          {/* Title + Icon */}
          <div className="flex items-center gap-2.5">
            {activeSkill.hasIcon && (
              <span className="p-1.5 border border-[#cca766]/30 bg-[#120e0a]/60 text-[#cca766] shrink-0">
                <TechIcon
                  name={
                    activeSkill.name.startsWith("Docker")
                      ? "Docker"
                      : activeSkill.name
                  }
                  className="w-4 h-4"
                />
              </span>
            )}
            <h4 className="font-serif text-xl font-semibold text-[#f4eee3] leading-tight">
              {activeSkill.name}
            </h4>
          </div>

          {/* Concise Definition / Usage */}
          <p className="text-xs text-[#e8dfd0]/95 font-light leading-relaxed">
            {activeSkill.summary}
          </p>

          {/* Linked Project Case Studies */}
          {activeSkill.projectAssociation && (
            <div className="pt-2 border-t border-[#cca766]/18 space-y-1.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#cca766]/90 block">
                Shipped &amp; Applied In
              </span>
              <div className="flex flex-wrap gap-1.5">
                {getLinkedProjects(activeSkill.projectAssociation).map(
                  (proj) =>
                    proj.slug ? (
                      <Link
                        key={proj.label}
                        href={`/projects/${proj.slug}`}
                        className="gallery-btn-wipe inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 border border-[#cca766]/40 bg-[#120e0a]/55 text-[#f4eee3] rounded-[1px] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#cca766]"
                      >
                        <span>{proj.label}</span>
                        <span className="text-[#cca766]" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    ) : (
                      <span
                        key={proj.label}
                        className="font-mono text-[10px] uppercase tracking-[0.12em] px-2 py-1 border border-[#cca766]/25 bg-[#120e0a]/45 text-[#dfd5c2]"
                      >
                        {proj.label}
                      </span>
                    )
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
