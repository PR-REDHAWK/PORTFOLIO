"use client";

import { useState } from "react";
import { exhibitionChapters } from "@/data/exhibition";
import { skillsInventory, currentlyExploring, TechStatus } from "@/data/skills";
import { TechIcon } from "@/components/skills/TechIcon";
import { Reveal } from "@/components/ui/Reveal";

export function WorkshopSection() {
  const chapter = exhibitionChapters[2];
  const [selectedFilter, setSelectedFilter] = useState<"all" | TechStatus>("all");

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

  return (
    <section
      id={chapter.id}
      data-exhibition-index={chapter.index}
      aria-labelledby="workshop-heading"
      className="relative z-10 w-full min-h-[100svh] px-6 sm:px-10 xl:pr-20 py-28 sm:py-32 overflow-hidden scroll-mt-16"
    >
      {/* Legacy #skills anchor alias */}
      <span id="skills" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full space-y-14 sm:space-y-16">
        {/* Museum Exhibition Header & Catalogue Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 bg-[#15120e]/76 backdrop-blur-sm border border-[#cca766]/20 p-6 sm:p-8 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
          <Reveal>
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="text-[#cca766] text-[10px] leading-none"
                  aria-hidden="true"
                >
                  ◆
                </span>
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#cca766]">
                  {chapter.number} — {chapter.title}
                </span>
                <span className="w-6 h-px bg-[#cca766]/35" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#c9bfa8]/80">
                  {chapter.roleLabel}
                </span>
              </div>

              <h2
                id="workshop-heading"
                className="font-serif font-semibold text-4xl sm:text-5xl md:text-[54px] tracking-tight text-[#f4eee3] leading-[1.04]"
              >
                The Workshop &amp; Curated Stack
              </h2>

              <div
                className="h-px w-28 bg-gradient-to-r from-[#cca766]/75 to-transparent"
                aria-hidden="true"
              />

              <p className="text-sm sm:text-base text-[#cfc6b4] font-light leading-relaxed">
                Languages, frameworks, and infrastructure catalogued as working instruments—distinguishing what has been shipped in projects from tools practiced through study.
              </p>
            </div>
          </Reveal>

          {/* Editorial Filter Tabs */}
          <Reveal delayMs={120}>
            <div
              role="tablist"
              aria-label="Filter technology exhibits"
              className="flex flex-wrap items-center gap-5 border-b border-[#cca766]/20 pb-2 shrink-0"
            >
              {(
                [
                  { id: "all", label: "Complete Archive" },
                  { id: "demonstrated", label: "Proven in Projects" },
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
                    className={`font-mono text-[11px] uppercase tracking-[0.18em] pb-2 -mb-[9px] transition-colors cursor-pointer border-b-2 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#cca766] ${
                      isActive
                        ? "text-[#f4eee3] border-[#cca766]"
                        : "text-[#c9bfa8]/65 border-transparent hover:text-[#f4eee3]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Exhibits I–VI: Symmetrical Colonnade Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
          {primaryCategories.map((category, idx) => (
            <Reveal key={category.id} delayMs={80 + idx * 60}>
              <article className="h-full bg-[#15120e]/82 backdrop-blur-sm border border-[#cca766]/22 border-t-2 border-t-[#cca766]/55 p-6 sm:p-7 flex flex-col justify-between shadow-[0_16px_44px_rgba(0,0,0,0.45)] hover:border-[#cca766]/45 transition-colors duration-300">
                <div className="space-y-5">
                  {/* Collection Header */}
                  <div className="space-y-2 pb-4 border-b border-[#cca766]/15">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#cca766]">
                        Exhibit {category.roman}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[#c9bfa8]/60">
                        {category.items.length} {category.items.length === 1 ? "Entry" : "Entries"}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#f4eee3] tracking-wide">
                      {category.title}
                    </h3>

                    <p className="text-xs text-[#c9bfa8]/80 font-light leading-relaxed">
                      {category.shortDescription}
                    </p>
                  </div>

                  {/* Curated Artifact Entries */}
                  <ul className="divide-y divide-[#cca766]/10">
                    {category.items.map((tech) => (
                      <li
                        key={tech.name}
                        className="group py-3 first:pt-1 last:pb-0 flex items-start gap-3.5"
                      >
                        <div className="mt-0.5 text-[#c9bfa8]/75 group-hover:text-[#cca766] transition-colors duration-200 shrink-0">
                          <TechIcon name={tech.name} className="w-[18px] h-[18px]" />
                        </div>

                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-serif text-lg font-medium text-[#f4eee3] group-hover:text-[#cca766] transition-colors duration-200 leading-none">
                              {tech.name}
                            </span>

                            <span
                              className={`font-mono text-[9px] uppercase tracking-[0.16em] px-1.5 py-0.5 border shrink-0 ${
                                tech.status === "demonstrated"
                                  ? "border-[#cca766]/40 text-[#cca766] bg-[#cca766]/10"
                                  : "border-[#c9bfa8]/25 text-[#c9bfa8]/65"
                              }`}
                            >
                              {tech.status === "demonstrated" ? "Shipped" : "Applied"}
                            </span>
                          </div>

                          {tech.description && (
                            <p className="text-xs text-[#c9bfa8]/80 font-light leading-snug">
                              {tech.description}
                            </p>
                          )}

                          {tech.projectAssociation && (
                            <p className="font-mono text-[10px] tracking-wide text-[#cca766]/80">
                              Provenance: {tech.projectAssociation}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Special Collection VII: AI & Applied ML (Wide Gallery Showcase) */}
        {aiMlCategory && (
          <Reveal delayMs={160}>
            <article className="bg-[#15120e]/82 backdrop-blur-sm border border-[#cca766]/22 border-t-2 border-t-[#cca766]/55 p-6 sm:p-8 shadow-[0_16px_44px_rgba(0,0,0,0.45)] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#cca766]/15">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#cca766] block">
                    Exhibit {aiMlCategory.roman} · Specialized Wing
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#f4eee3]">
                    {aiMlCategory.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#c9bfa8]/80 font-light max-w-md">
                  {aiMlCategory.shortDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {aiMlCategory.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group p-4 bg-[#100e0b]/75 border border-[#cca766]/15 hover:border-[#cca766]/45 transition-colors duration-200 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="text-[#c9bfa8]/80 group-hover:text-[#cca766] transition-colors">
                          <TechIcon name={tech.name} className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#cca766]">
                          Shipped
                        </span>
                      </div>
                      <h4 className="font-serif text-lg font-medium text-[#f4eee3] group-hover:text-[#cca766] transition-colors">
                        {tech.name}
                      </h4>
                      {tech.description && (
                        <p className="text-xs text-[#c9bfa8]/75 font-light leading-relaxed">
                          {tech.description}
                        </p>
                      )}
                    </div>
                    {tech.projectAssociation && (
                      <p className="font-mono text-[10px] text-[#cca766]/80 pt-2 border-t border-[#cca766]/10">
                        {tech.projectAssociation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        )}

        {/* Active Study Bench & Plate III Plaque */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-9">
            <Reveal delayMs={180}>
              <div className="bg-[#15120e]/78 backdrop-blur-sm border border-[#cca766]/20 p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#cca766]/15">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[#cca766] text-[9px]" aria-hidden="true">
                      ◆
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#cca766]">
                      In Active Study · Ongoing Exploration
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#c9bfa8]/60">
                    Not Listed as Production Mastery
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {currentlyExploring.map((item) => (
                    <div
                      key={item.name}
                      className="pl-3.5 border-l border-[#cca766]/45 space-y-1"
                    >
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#cca766]/80 block">
                        {item.area}
                      </span>
                      <p className="font-serif text-base font-medium text-[#f4eee3]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#c9bfa8]/75 font-light leading-snug">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal delayMs={220}>
              <div className="flex items-center justify-between lg:flex-col lg:items-end lg:text-right gap-2 p-4 bg-[#15120e]/74 backdrop-blur-xs border border-[#cca766]/18">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#cca766]">
                    Plate {chapter.roman} · {chapter.painting.year}
                  </p>
                  <p className="font-serif italic text-sm text-[#f4eee3]">
                    {chapter.painting.title}
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#c9bfa8]/80">
                  {chapter.painting.artist}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
