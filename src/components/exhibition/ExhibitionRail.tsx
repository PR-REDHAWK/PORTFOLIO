"use client";

import { exhibitionChapters } from "@/data/exhibition";
import { useExhibition } from "./ExhibitionContext";

export function ExhibitionRail() {
  const { activeIndex, scrollToChapter } = useExhibition();

  return (
    <aside
      aria-label="Exhibition chapter navigation"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end select-none"
    >
      <div className="flex flex-col items-end gap-3 py-3">
        {exhibitionChapters.map((chapter) => {
          const isActive = chapter.index === activeIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToChapter(chapter.id)}
              aria-label={`Jump to ${chapter.number} — ${chapter.title}`}
              aria-current={isActive ? "location" : undefined}
              className="group flex items-center gap-2.5 py-1 cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold rounded-xs"
            >
              {/* Full Chapter Label revealed on hover */}
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 bg-gallery-obsidian/92 border border-gallery-gold/25 text-gallery-ivory opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap shadow-lg">
                {chapter.number} — {chapter.title}
              </span>

              {/* Compact Number & Architectural Plate Tick */}
              <span
                className={`font-mono text-[9px] tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-gallery-gold font-semibold"
                    : "text-gallery-ivory/35 group-hover:text-gallery-ivory/80"
                }`}
              >
                {chapter.number}
              </span>
              <span
                className={`block transition-all duration-300 ${
                  isActive
                    ? "w-5 h-[2px] bg-gallery-gold shadow-[0_0_8px_rgba(200,164,97,0.45)]"
                    : "w-2 h-px bg-gallery-ivory/30 group-hover:w-4 group-hover:bg-gallery-ivory/80"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
