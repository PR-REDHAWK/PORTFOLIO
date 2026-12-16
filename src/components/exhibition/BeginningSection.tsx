"use client";

import { siteConfig } from "@/data/site";
import { exhibitionChapters } from "@/data/exhibition";
import { useExhibition } from "./ExhibitionContext";

export function BeginningSection() {
  const chapter = exhibitionChapters[0];
  const { scrollToChapter } = useExhibition();
  const { contact } = siteConfig;

  return (
    <section
      id={chapter.id}
      data-exhibition-index={chapter.index}
      aria-labelledby="beginning-heading"
      className="relative z-10 w-full min-h-[100svh] flex flex-col justify-between px-6 sm:px-10 pt-24 sm:pt-28 pb-8 sm:pb-10 overflow-hidden"
    >
      {/* Legacy #hero anchor alias */}
      <span id="hero" className="sr-only" aria-hidden="true" />

      {/* Main Editorial Content — Positioned in the upper-left cavern shadow to keep the golden boat & dawn horizon clear */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-start sm:justify-center pt-4 sm:pt-0 pb-28 sm:pb-16">
        <div className="max-w-xl space-y-6 sm:space-y-7">
          {/* Curatorial Plate Eyebrow */}
          <div className="inline-flex items-center gap-3">
            <span
              className="text-gallery-gold text-[10px] leading-none"
              aria-hidden="true"
            >
              ◆
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-gallery-gold">
              {chapter.number} — {chapter.title}
            </span>
            <span className="w-8 h-px bg-gallery-gold/40" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-gallery-stone/80 hidden sm:inline">
              {chapter.roleLabel}
            </span>
          </div>

          {/* Display Title & Role Identity */}
          <div className="space-y-3">
            <h1
              id="beginning-heading"
              className="font-serif font-semibold text-5xl sm:text-6xl md:text-7xl tracking-tight text-gallery-ivory leading-[0.98] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
            >
              {siteConfig.name}
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl md:text-[26px] text-gallery-parchment/95 tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              Software Engineer &amp; Full-Stack Developer
            </p>
          </div>

          {/* Ornamental Museum Hairline */}
          <div className="gallery-hairline w-48" aria-hidden="true" />

          {/* Concise Exhibition Introduction */}
          <p className="text-sm sm:text-base text-gallery-stone font-light leading-relaxed max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            Building resilient full-stack systems, AI-powered applications, and
            algorithmic software from India—curated here as an exhibition of
            engineering craft.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => scrollToChapter("explorer")}
              className="group font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase px-6 py-3.5 bg-gallery-gold text-gallery-obsidian font-medium hover:bg-gallery-ivory transition-colors duration-300 flex items-center gap-2.5 cursor-pointer rounded-[1px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-gallery-ivory shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
            >
              <span>Explore My Journey</span>
              <span
                className="transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              >
                ↓
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToChapter("discovery")}
              className="group font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase px-6 py-3.5 border border-gallery-gold/55 bg-gallery-obsidian/45 backdrop-blur-xs text-gallery-ivory hover:border-gallery-gold hover:bg-gallery-obsidian/75 transition-all duration-300 flex items-center gap-2.5 cursor-pointer rounded-[1px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-gallery-gold"
            >
              <span>View My Work</span>
              <span
                className="text-gallery-gold transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
            </button>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-[11px] tracking-[0.16em] uppercase">
            {contact.socials
              .filter((s) => s.isAvailable && s.url)
              .map((social) => (
                <a
                  key={social.platform}
                  href={social.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gallery-stone hover:text-gallery-gold transition-colors inline-flex items-center gap-1.5 py-0.5 border-b border-transparent hover:border-gallery-gold/60 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
                >
                  <span>{social.label}</span>
                  <span className="text-gallery-gold text-[10px]" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}

            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="text-gallery-stone hover:text-gallery-gold transition-colors inline-flex items-center gap-1.5 py-0.5 border-b border-transparent hover:border-gallery-gold/60 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
              >
                <span>Email</span>
                <span className="text-gallery-gold text-[10px]" aria-hidden="true">
                  ↗
                </span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Gallery Plaque & Scroll Cue — Aligned right so the boat on bottom-left remains unobstructed */}
      <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-end gap-4 sm:gap-8">
        <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
          <div className="text-left sm:text-right space-y-0.5 bg-gallery-obsidian/55 backdrop-blur-xs px-3.5 py-2 border border-gallery-gold/20">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-gallery-gold">
              Plate {chapter.roman} · {chapter.painting.year}
            </p>
            <p className="font-serif italic text-sm text-gallery-ivory/95">
              {chapter.painting.title}
            </p>
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-gallery-stone/80">
              {chapter.painting.artist}
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToChapter("explorer")}
            aria-label="Scroll to Chapter 02 — The Explorer"
            className="hidden sm:flex flex-col items-center gap-2 group cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold p-1"
          >
            <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-gallery-stone/80 group-hover:text-gallery-gold transition-colors">
              Enter
            </span>
            <span className="w-px h-8 bg-gradient-to-b from-gallery-gold/80 to-transparent group-hover:h-10 transition-all duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
}
