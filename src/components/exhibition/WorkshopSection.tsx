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
                    className={`font-mono text-[11px] uppercase tracking-[0.16em] pb-2.5 -mb-[11px] transition-all cursor-pointer border-b-2 inline-flex items-center gap-1.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#cca766] ${
                      isActive
                        ? "text-[#f4eee3] border-[#cca766]"
                        : "text-[#e5dbc6]/75 border-transparent hover:text-[#f4eee3]"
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
          {primaryCategories.map((category, idx) => (
            <Reveal key={category.id} delayMs={60 + idx * 45}>
              <article className="relative py-5 border-t border-[#cca766]/35 flex flex-col justify-between gap-4">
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
                          className={`group inline-flex items-center gap-2 px-3 py-1.5 border backdrop-blur-[2px] transition-colors duration-200 ${
                            isShipped
                              ? "bg-[#120e0a]/62 border-[#cca766]/35 hover:border-[#cca766]/75 text-[#f4eee3]"
                              : "bg-[#120e0a]/42 border-[#e5dbc6]/22 hover:border-[#e5dbc6]/50 text-[#e5dbc6]"
                          }`}
                        >
                          <span className="text-[#e5dbc6]/80 group-hover:text-[#cca766] transition-colors shrink-0">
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
                        </div>
                      );
                    })}
                  </div>
                </div>

                <p className="relative z-10 text-xs text-[#dfd5c2]/85 font-light leading-snug drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  {category.caption}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom Blended Row: Applied AI/ML + Currently Exploring + Plate III */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
          {/* Applied AI & ML Specimen Strip (5 cols) */}
          {aiMlCategory && (
            <div className="lg:col-span-5">
              <Reveal delayMs={120}>
                <article className="relative py-5 border-t border-[#cca766]/35 space-y-3.5">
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
                      {aiMlCategory.items.map((tech) => (
                        <div
                          key={tech.name}
                          title={
                            tech.projectAssociation
                              ? `Used in: ${tech.projectAssociation}`
                              : undefined
                          }
                          className="group inline-flex items-center gap-2 px-3 py-1.5 bg-[#120e0a]/62 backdrop-blur-[2px] border border-[#cca766]/35 hover:border-[#cca766]/75 text-[#f4eee3] transition-colors"
                        >
                          <span className="text-[#e5dbc6]/80 group-hover:text-[#cca766] transition-colors shrink-0">
                            <TechIcon name={tech.name} className="w-4 h-4" />
                          </span>
                          <span className="font-sans text-xs sm:text-[13px]">
                            {tech.name}
                          </span>
                          <span className="text-[8px] text-[#cca766] leading-none">
                            ◆
                          </span>
                        </div>
                      ))}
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
              <div className="relative py-5 border-t border-[#cca766]/30 space-y-3.5">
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
                    {currentlyExploring.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#cca766]/25 bg-[#120e0a]/50 backdrop-blur-[2px] text-xs text-[#efe7d8] font-light"
                      >
                        <span className="font-mono text-[9px] uppercase tracking-wider text-[#cca766]">
                          {item.area}
                        </span>
                        <span className="text-[#cca766]/45">·</span>
                        <span>{item.name}</span>
                      </span>
                    ))}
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
              <div className="flex items-center justify-between lg:flex-col lg:items-end lg:text-right gap-1.5 px-4 py-3 bg-[#120e0a]/55 backdrop-blur-xs border border-[#cca766]/25">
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
    </section>
  );
}
