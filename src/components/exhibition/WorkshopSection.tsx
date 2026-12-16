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
      className="relative z-10 w-full min-h-[100svh] flex flex-col justify-center px-6 sm:px-10 xl:pr-20 py-24 sm:py-28 overflow-hidden scroll-mt-16"
    >
      {/* Legacy #skills anchor alias */}
      <span id="skills" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full space-y-8 sm:space-y-10">
        {/* Compact Museum Header & Wing Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-[#15120e]/74 backdrop-blur-sm border border-[#cca766]/20 px-6 py-5 sm:px-8 sm:py-6 shadow-[0_14px_40px_rgba(0,0,0,0.42)]">
          <Reveal>
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="text-[#cca766] text-[10px]" aria-hidden="true">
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
                className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[46px] tracking-tight text-[#f4eee3] leading-[1.06]"
              >
                The Workshop &amp; Curated Stack
              </h2>

              <p className="text-xs sm:text-sm text-[#cfc6b4] font-light leading-relaxed">
                Technologies organized like museum specimens—marked with{" "}
                <span className="text-[#cca766]">◆</span> where shipped in projects.
              </p>
            </div>
          </Reveal>

          {/* Underlined Wing Filter Tabs */}
          <Reveal delayMs={100}>
            <div
              role="tablist"
              aria-label="Filter technology exhibits"
              className="flex flex-wrap items-center gap-5 border-b border-[#cca766]/20 pb-2 shrink-0"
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
                    className={`font-mono text-[11px] uppercase tracking-[0.16em] pb-2 -mb-[9px] transition-colors cursor-pointer border-b-2 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#cca766] ${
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

        {/* Sleek 3x2 Museum Specimen Grid (Exhibits I–VI) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
          {primaryCategories.map((category, idx) => (
            <Reveal key={category.id} delayMs={60 + idx * 45}>
              <article className="h-full bg-[#15120e]/80 backdrop-blur-sm border border-[#cca766]/20 border-t-2 border-t-[#cca766]/55 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_12px_36px_rgba(0,0,0,0.4)] hover:border-[#cca766]/45 transition-colors duration-300">
                <div className="space-y-4">
                  {/* Minimal Roman Header */}
                  <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#cca766]/15">
                    <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-[#f4eee3] tracking-wide">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#cca766] mr-2.5 align-middle">
                        {category.roman}
                      </span>
                      {category.title}
                    </h3>
                  </div>

                  {/* Specimen Chips */}
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((tech) => {
                      const isShipped = tech.status === "demonstrated";
                      return (
                        <div
                          key={tech.name}
                          title={
                            tech.projectAssociation
                              ? `Used in: ${tech.projectAssociation}`
                              : isShipped
                              ? "Used in shipped projects"
                              : "Applied through coursework and study"
                          }
                          className={`group inline-flex items-center gap-2 px-3 py-1.5 border transition-colors duration-200 ${
                            isShipped
                              ? "bg-[#100e0b]/85 border-[#cca766]/28 hover:border-[#cca766]/65 text-[#f4eee3]"
                              : "bg-[#100e0b]/55 border-[#c9bfa8]/18 hover:border-[#c9bfa8]/45 text-[#c9bfa8]"
                          }`}
                        >
                          <span className="text-[#c9bfa8]/75 group-hover:text-[#cca766] transition-colors shrink-0">
                            <TechIcon name={tech.name} className="w-4 h-4" />
                          </span>
                          <span className="font-sans text-xs sm:text-[13px] font-normal tracking-wide">
                            {tech.name}
                          </span>
                          {isShipped && (
                            <span
                              className="text-[8px] text-[#cca766]/85 leading-none"
                              aria-label="Project proven"
                            >
                              ◆
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Single-line Curatorial Footnote */}
                <p className="text-[11px] text-[#c9bfa8]/70 font-light leading-snug pt-1">
                  {category.caption}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom Compact Row: Applied AI/ML + Currently Exploring + Plate III */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Applied AI & ML Specimen Strip (5 cols) */}
          {aiMlCategory && (
            <div className="lg:col-span-5">
              <Reveal delayMs={120} className="h-full">
                <article className="h-full bg-[#15120e]/80 backdrop-blur-sm border border-[#cca766]/20 border-t-2 border-t-[#cca766]/55 p-5 flex flex-col justify-between gap-4 shadow-[0_12px_36px_rgba(0,0,0,0.4)]">
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between pb-2 border-b border-[#cca766]/15">
                      <h3 className="font-serif text-xl font-semibold text-[#f4eee3]">
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#cca766] mr-2.5 align-middle">
                          {aiMlCategory.roman}
                        </span>
                        {aiMlCategory.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {aiMlCategory.items.map((tech) => (
                        <div
                          key={tech.name}
                          title={
                            tech.projectAssociation
                              ? `Used in: ${tech.projectAssociation}`
                              : undefined
                          }
                          className="group inline-flex items-center gap-2 px-3 py-1.5 bg-[#100e0b]/85 border border-[#cca766]/28 hover:border-[#cca766]/65 text-[#f4eee3] transition-colors"
                        >
                          <span className="text-[#c9bfa8]/75 group-hover:text-[#cca766] transition-colors shrink-0">
                            <TechIcon name={tech.name} className="w-4 h-4" />
                          </span>
                          <span className="font-sans text-xs sm:text-[13px]">
                            {tech.name}
                          </span>
                          <span className="text-[8px] text-[#cca766]/85 leading-none">
                            ◆
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] text-[#c9bfa8]/70 font-light">
                    {aiMlCategory.caption}
                  </p>
                </article>
              </Reveal>
            </div>
          )}

          {/* Currently Exploring Study Bench (4 cols) */}
          <div className={aiMlCategory ? "lg:col-span-4" : "lg:col-span-9"}>
            <Reveal delayMs={160} className="h-full">
              <div className="h-full bg-[#15120e]/76 backdrop-blur-sm border border-[#cca766]/18 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#cca766]/15">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#cca766] flex items-center gap-2">
                      <span className="text-[8px]" aria-hidden="true">
                        ◆
                      </span>
                      Currently Exploring
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#c9bfa8]/60">
                      Ongoing Study
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {currentlyExploring.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#cca766]/20 bg-[#100e0b]/60 text-xs text-[#dfd7c6] font-light"
                      >
                        <span className="font-mono text-[9px] uppercase tracking-wider text-[#cca766]/75">
                          {item.area}
                        </span>
                        <span className="text-[#cca766]/35">·</span>
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-[#c9bfa8]/65 font-light">
                  In active study—separated from shipped project experience.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Plate III Plaque (3 cols) */}
          <div className="lg:col-span-3 flex items-end">
            <Reveal delayMs={200} className="w-full">
              <div className="flex items-center justify-between lg:flex-col lg:items-end lg:text-right gap-1.5 p-4 bg-[#15120e]/74 backdrop-blur-xs border border-[#cca766]/18">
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
