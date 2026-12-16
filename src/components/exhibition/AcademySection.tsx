import Link from "next/link";
import { exhibitionChapters } from "@/data/exhibition";
import { achievementsData } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";

export function AcademySection() {
  const chapter = exhibitionChapters[4];
  const { competitiveProgramming, hackathons } = achievementsData;

  return (
    <section
      id={chapter.id}
      data-exhibition-index={chapter.index}
      aria-labelledby="academy-heading"
      className="relative z-10 w-full min-h-[100svh] px-6 sm:px-10 xl:pr-20 py-28 sm:py-32 overflow-hidden scroll-mt-16"
    >
      {/* Legacy #achievements anchor alias */}
      <span id="achievements" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full space-y-16 sm:space-y-20">
        {/* Open Fresco Header — Floats cleanly over Raphael's vaulted ceiling */}
        <Reveal>
          <div
            className="max-w-3xl space-y-4 p-2 sm:p-4 pb-8"
            style={{
              background:
                "radial-gradient(ellipse at 25% 50%, rgba(16, 13, 9, 0.66) 0%, transparent 82%)",
            }}
          >
            <div className="inline-flex items-center gap-2.5">
              <span
                className="text-[#d1a85e] text-[10px] leading-none"
                aria-hidden="true"
              >
                ◆
              </span>
              <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#d1a85e] drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                {chapter.number} — {chapter.title}
              </span>
              <span className="w-6 h-px bg-[#d1a85e]/45" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#f5efe4]/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                {chapter.roleLabel}
              </span>
            </div>

            <h2
              id="academy-heading"
              className="font-serif font-semibold text-4xl sm:text-5xl md:text-[56px] tracking-tight text-[#f5efe4] leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]"
            >
              Milestones, Contests &amp; Collaborative Inquiry
            </h2>

            <div
              className="h-px w-28 bg-gradient-to-r from-[#d1a85e]/85 to-transparent"
              aria-hidden="true"
            />

            <p className="text-sm sm:text-base text-[#efe5d0] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              A chronological record of competitive hackathons and sustained algorithmic problem solving—shaped through collaboration, rapid prototyping, and disciplined practice.
            </p>
          </div>
        </Reveal>

        {/* Part I: Editorial Hackathon & Competition Chronology */}
        <div className="space-y-8">
          <Reveal delayMs={80}>
            <div className="flex items-center justify-between pb-3 border-b border-[#d1a85e]/30">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#d1a85e] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                <span className="text-[9px]" aria-hidden="true">
                  ◆
                </span>
                Chronicle I · Hackathons &amp; Engineering Competitions
              </h3>
              <span className="font-mono text-[10px] text-[#f5efe4]/75 uppercase tracking-[0.16em] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                Verified Record
              </span>
            </div>
          </Reveal>

          <div className="relative pl-6 sm:pl-10 border-l border-[#d1a85e]/35 space-y-8">
            {hackathons.map((event, idx) => (
              <Reveal key={event.id} delayMs={100 + idx * 70}>
                <article className="relative py-6 border-b border-[#d1a85e]/18 last:border-b-0">
                  {/* Soft feathered backdrop behind chronology row */}
                  <div
                    className="absolute -inset-4 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at 45% 50%, rgba(14, 11, 8, 0.76) 0%, rgba(14, 11, 8, 0.44) 58%, transparent 90%)",
                    }}
                    aria-hidden="true"
                  />

                  {/* Timeline Node Ornament */}
                  <span
                    className="absolute -left-[29px] sm:-left-[45px] top-8 w-2.5 h-2.5 rotate-45 bg-[#14110c] border border-[#d1a85e] z-10"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Year & Recognition Column (4 cols) */}
                    <div className="lg:col-span-4 space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[11px] tracking-[0.16em] text-[#e6dcc8]">
                          {event.year}
                        </span>
                        <span className="text-[#d1a85e]/50">/</span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 border border-[#d1a85e]/50 bg-[#120e0a]/60 text-[#d1a85e] font-medium">
                          {event.recognition}
                        </span>
                      </div>

                      <h4 className="font-serif font-semibold text-2xl sm:text-3xl text-[#f5efe4] leading-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                        {event.title}
                      </h4>

                      {event.organizer && (
                        <p className="font-mono text-[11px] text-[#dfd5c2]/85 tracking-wide drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                          {event.organizer}
                        </p>
                      )}
                    </div>

                    {/* Narrative & Related Work Column (8 cols) */}
                    <div className="lg:col-span-8 flex flex-col justify-between space-y-4 lg:border-l lg:border-[#d1a85e]/25 lg:pl-7">
                      <p className="text-sm sm:text-[15px] text-[#efe5d0] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                        {event.description}
                      </p>

                      {event.relatedProject && (
                        <div className="flex items-center justify-between pt-3 border-t border-[#d1a85e]/20 text-xs font-mono">
                          <span className="text-[#dfd5c2]/75 uppercase tracking-[0.14em]">
                            Associated System
                          </span>
                          {event.relatedProject.slug ? (
                            <Link
                              href={`/projects/${event.relatedProject.slug}`}
                              className="text-[#f5efe4] hover:text-[#d1a85e] transition-colors inline-flex items-center gap-1.5 font-medium"
                            >
                              <span>{event.relatedProject.name}</span>
                              <span className="text-[#d1a85e]" aria-hidden="true">
                                →
                              </span>
                            </Link>
                          ) : (
                            <span className="text-[#f5efe4] font-medium">
                              {event.relatedProject.name}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Part II: Algorithmic & Competitive Programming Ledger */}
        <div className="space-y-8">
          <Reveal delayMs={100}>
            <div className="flex items-center justify-between pb-3 border-b border-[#d1a85e]/30">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#d1a85e] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                <span className="text-[9px]" aria-hidden="true">
                  ◆
                </span>
                Chronicle II · Algorithmic Problem Solving
              </h3>
              <span className="font-mono text-[10px] text-[#f5efe4]/75 uppercase tracking-[0.16em] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                Historical Figures
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            {competitiveProgramming.map((platform, idx) => (
              <Reveal key={platform.id} delayMs={140 + idx * 80}>
                <article className="relative h-full py-6 border-t border-[#d1a85e]/35 flex flex-col justify-between space-y-6">
                  <div
                    className="absolute -inset-4 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 50%, rgba(14, 11, 8, 0.78) 0%, rgba(14, 11, 8, 0.45) 60%, transparent 92%)",
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-6">
                    {/* Platform Title Row */}
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#d1a85e]/20">
                      <div className="space-y-1">
                        <h4 className="font-serif font-semibold text-3xl text-[#f5efe4] tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                          {platform.name}
                        </h4>
                        <p className="font-mono text-[11px] text-[#e5dbc6]/85">
                          {platform.tagline}
                        </p>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 border border-[#d1a85e]/30 bg-[#120e0a]/55 text-[#e5dbc6] shrink-0">
                        {platform.statusLabel}
                      </span>
                    </div>

                    {/* Monumental Numerals — Open Hairline Columns */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="pl-4 border-l border-[#d1a85e]/50">
                        <div className="font-serif font-semibold text-4xl sm:text-5xl text-[#f5efe4] leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                          {platform.problemsSolved}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d1a85e] mt-2">
                          Problems Solved
                        </div>
                        {platform.problemsSolvedContext && (
                          <p className="text-[11px] text-[#e5dbc6]/80 mt-1 font-light leading-snug">
                            {platform.problemsSolvedContext}
                          </p>
                        )}
                      </div>

                      {platform.peakRating && (
                        <div className="pl-4 border-l border-[#d1a85e]/50">
                          <div className="font-serif font-semibold text-4xl sm:text-5xl text-[#d1a85e] leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                            {platform.peakRating.value}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5efe4] mt-2">
                            {platform.peakRating.label}
                          </div>
                          {platform.peakRating.detail && (
                            <p className="text-[11px] text-[#e5dbc6]/80 mt-1 font-light leading-snug">
                              {platform.peakRating.detail}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Percentile & Badge Count */}
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                      {platform.rankingPercentile && (
                        <span className="px-3 py-1 bg-[#120e0a]/55 backdrop-blur-[2px] border border-[#d1a85e]/30 text-[#f5efe4]">
                          <span className="text-[#d1a85e]">Global Contest Percentile:</span>{" "}
                          {platform.rankingPercentile}
                        </span>
                      )}
                      {platform.badgesCount && (
                        <span className="px-3 py-1 bg-[#120e0a]/55 backdrop-blur-[2px] border border-[#d1a85e]/30 text-[#f5efe4]">
                          <span className="text-[#d1a85e]">{platform.badgesCount}</span>{" "}
                          Verified Badges
                        </span>
                      )}
                    </div>

                    {/* Badge Catalogue */}
                    <div className="space-y-2.5 pt-3 border-t border-[#d1a85e]/18">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e5dbc6]/80 block">
                        Consistency &amp; Tier Distinctions
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {platform.badges.map((badge, bIdx) => (
                          <span
                            key={`${badge.name}-${bIdx}`}
                            title={badge.description}
                            className="px-2.5 py-1 border border-[#d1a85e]/25 bg-[#120e0a]/50 backdrop-blur-[2px] text-[11px] font-mono text-[#efe5d0]"
                          >
                            {badge.name}
                            {badge.year ? (
                              <span className="text-[#d1a85e]/90 ml-1">
                                ({badge.year})
                              </span>
                            ) : null}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* External Profile Footer */}
                  <div className="relative z-10 pt-4 border-t border-[#d1a85e]/20 flex items-center justify-between font-mono text-[11px]">
                    {platform.profileUrl ? (
                      <a
                        href={platform.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#f5efe4] hover:text-[#d1a85e] uppercase tracking-[0.14em] transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>Visit {platform.name} Profile</span>
                        <span className="text-[#d1a85e]" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    ) : (
                      <span className="text-[#e5dbc6]/65 uppercase tracking-[0.14em]">
                        Profile link on request
                      </span>
                    )}
                    <span className="text-[10px] text-[#d1a85e]/85 uppercase tracking-[0.16em]">
                      Archived
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Plate V Curatorial Plaque */}
        <div className="flex justify-end">
          <Reveal delayMs={180}>
            <div className="flex items-center justify-between sm:justify-end gap-6 px-4 py-3 bg-[#120e0a]/55 backdrop-blur-xs border border-[#d1a85e]/25">
              <div className="sm:text-right">
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#d1a85e]">
                  Plate {chapter.roman} · {chapter.painting.year}
                </p>
                <p className="font-serif italic text-sm text-[#f5efe4]">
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
    </section>
  );
}
