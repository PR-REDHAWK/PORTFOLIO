import { siteConfig } from "@/data/site";
import { exhibitionChapters } from "@/data/exhibition";
import { Reveal } from "@/components/ui/Reveal";

export function ExplorerSection() {
  const chapter = exhibitionChapters[1];
  const { education, interests } = siteConfig;

  return (
    <section
      id={chapter.id}
      data-exhibition-index={chapter.index}
      aria-labelledby="explorer-heading"
      className="relative z-10 w-full min-h-[100svh] flex flex-col justify-between px-6 sm:px-10 xl:pr-20 py-24 sm:py-28 overflow-hidden scroll-mt-16"
    >
      {/* Legacy #about anchor alias */}
      <span id="about" className="sr-only" aria-hidden="true" />

      {/* Top Breathing Window on Mobile so the Wanderer remains clearly visible before text */}
      <div className="h-40 sm:h-48 lg:hidden pointer-events-none" aria-hidden="true" />

      {/* Split-Flank Frameless Composition: Left Flank (4 cols) · Open Center Window (4 cols) · Right Flank (4 cols) */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start w-full">
          {/* LEFT FLANK — Narrative, Journey & Personal Philosophy over feathered mist */}
          <div className="lg:col-span-4 relative py-4 sm:py-6 space-y-6">
            <div
              className="absolute -inset-6 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 42% 50%, rgba(12, 16, 20, 0.78) 0%, rgba(12, 16, 20, 0.48) 58%, transparent 90%)",
              }}
              aria-hidden="true"
            />

            <Reveal>
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2.5">
                  <span
                    className="text-[#cbb489] text-[10px] leading-none"
                    aria-hidden="true"
                  >
                    ◆
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#cbb489] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                    {chapter.number} — {chapter.title}
                  </span>
                  <span className="w-6 h-px bg-[#cbb489]/40" aria-hidden="true" />
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#d8e0e3]/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                    {chapter.roleLabel}
                  </span>
                </div>

                <h2
                  id="explorer-heading"
                  className="font-serif font-semibold text-3xl sm:text-4xl xl:text-[44px] tracking-tight text-[#f4f1ea] leading-[1.06] drop-shadow-[0_3px_18px_rgba(0,0,0,0.95)]"
                >
                  Standing above what is known, mapping what comes next.
                </h2>

                <div
                  className="h-px w-24 bg-gradient-to-r from-[#cbb489]/80 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="relative z-10 space-y-4 text-sm sm:text-[15px] text-[#e1e6e8] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                <p>
                  I&apos;m <span className="text-[#f4f1ea] font-normal">Priyanshu Panwar</span>, a Computer Science and Engineering undergraduate based in {siteConfig.location}. My journey into software started with breaking down algorithms and quickly grew into designing complete systems from the database upward.
                </p>
                <p>
                  What keeps me curious is understanding how software holds together under real constraints—building backend services, APIs, and event-driven architectures alongside clear user interfaces. Whether tracking distributed anomalies, calibrating forecasting models, or working through competitive programming problems, I enjoy turning messy problems into reliable tools.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <blockquote className="relative z-10 pl-4 border-l border-[#cbb489]/75 space-y-1.5 pt-0.5">
                <p className="font-serif italic text-base sm:text-lg text-[#f2ece0] leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                  &ldquo;Learn the fundamentals deeply, build systems that stay honest when things fail, and let curiosity set the horizon.&rdquo;
                </p>
                <footer className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#cbb489] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                  Engineering Philosophy
                </footer>
              </blockquote>
            </Reveal>
          </div>

          {/* CENTER OPEN WINDOW — Leaves the central Wanderer figure completely unobstructed on desktop */}
          <div className="hidden lg:block lg:col-span-4 pointer-events-none" aria-hidden="true" />

          {/* RIGHT FLANK — Academic Grounding & Disciplines floating cleanly over feathered mist */}
          <div className="lg:col-span-4 relative py-4 sm:py-6 space-y-8">
            <div
              className="absolute -inset-6 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 58% 50%, rgba(12, 16, 20, 0.78) 0%, rgba(12, 16, 20, 0.48) 58%, transparent 90%)",
              }}
              aria-hidden="true"
            />

            {/* Academic Foundation */}
            <Reveal delayMs={140}>
              <div className="relative z-10 border-t border-[#cbb489]/35 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#cbb489] flex items-center gap-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                    <span className="text-[8px]" aria-hidden="true">◆</span>
                    Academic Foundation
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#d8e0e3]/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                    Class of {education.graduationYear}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-xl sm:text-[23px] font-semibold text-[#f4f1ea] leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                    {education.degree} in {education.field}
                  </h3>
                  <p className="text-sm text-[#e1e6e8] font-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                    {education.institution}
                  </p>
                  <p className="font-mono text-[11px] tracking-wide text-[#c2ccd0] pt-0.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                    {education.location}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Areas of Exploration */}
            <Reveal delayMs={220}>
              <div className="relative z-10 border-t border-[#cbb489]/30 pt-4 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#cbb489] flex items-center gap-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                    <span className="text-[8px]" aria-hidden="true">◆</span>
                    Disciplines &amp; Inquiry
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#d8e0e3]/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                    {interests.length} Tracks
                  </span>
                </div>

                <ul className="space-y-2">
                  {interests.map((interest, idx) => (
                    <li
                      key={interest}
                      className="flex items-baseline gap-3 text-sm drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]"
                    >
                      <span className="font-mono text-[10px] text-[#cbb489] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="h-px w-3 bg-[#cbb489]/40 self-center shrink-0" />
                      <span className="text-[#e1e6e8] font-light leading-snug">
                        {interest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Curatorial Plate Metadata */}
            <Reveal delayMs={280}>
              <div className="relative z-10 flex items-center justify-between px-4 py-3 bg-[#101519]/55 backdrop-blur-xs border border-[#cbb489]/25">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#cbb489]">
                    Plate {chapter.roman} · {chapter.painting.year}
                  </p>
                  <p className="font-serif italic text-sm text-[#f4f1ea]">
                    {chapter.painting.title}
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#d8e0e3]/85 text-right">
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
