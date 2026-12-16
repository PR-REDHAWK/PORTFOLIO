import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { exhibitionChapters } from "@/data/exhibition";
import { projectsData } from "@/data/projects";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProjectImagePlaceholder } from "@/components/projects/ProjectImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const discoveryChapter = exhibitionChapters[3];

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found · Priyanshu Panwar",
    };
  }

  return {
    title: `${project.title} · Engineering Monograph`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const stackGroups = [
    { label: "AI & Intelligence", items: project.technologyStack.aiMl },
    { label: "Backend & Services", items: project.technologyStack.backend },
    { label: "Frontend & Client", items: project.technologyStack.frontend },
    { label: "Database & Storage", items: project.technologyStack.database },
    { label: "Core Infrastructure", items: project.technologyStack.core },
  ].filter((group) => group.items && group.items.length > 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0b08] text-[#f5efe3] relative">
      {/* Persistent Atmospheric Fresco Backdrop — Disputation of the Holy Sacrament */}
      <div
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
        style={{ backgroundColor: discoveryChapter.painting.fallbackCanvas }}
        aria-hidden="true"
      >
        <Image
          src={discoveryChapter.painting.src}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover opacity-[0.44] sm:opacity-[0.48]"
          style={{ objectPosition: discoveryChapter.painting.objectPosition }}
        />

        {/* Breathable atmospheric sepia veil so fresco breathes between open editorial sections */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14, 11, 8, 0.36) 0%, rgba(14, 11, 8, 0.54) 38%, rgba(12, 9, 7, 0.78) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, transparent 25%, rgba(10, 8, 6, 0.72) 100%)",
          }}
        />
      </div>

      <Header />

      <main className="flex-1 pt-28 sm:pt-36 pb-24 px-6 relative z-10 overflow-hidden">
        <article className="max-w-5xl mx-auto w-full relative space-y-16 sm:space-y-20">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#d3ac64]/28">
            <Link
              href="/#discovery"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#e6dcc8] hover:text-[#f5efe3] transition-colors py-1 group drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64] rounded-xs"
            >
              <span
                className="text-[#d3ac64] transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              >
                ←
              </span>
              <span>Back to The Discovery</span>
            </Link>

            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#d3ac64] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
              <span className="text-[9px]" aria-hidden="true">
                ◆
              </span>
              {project.category}
            </span>
          </div>

          {/* 1. Project Header & Title */}
          <Reveal>
            <header className="relative space-y-6 py-2">
              <div
                className="absolute inset-0 -mx-4 sm:-mx-8 -my-4 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 32% 50%, rgba(14, 11, 8, 0.72) 0%, rgba(14, 11, 8, 0.36) 56%, transparent 86%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-4">
                <h1 className="font-serif font-semibold text-5xl sm:text-6xl md:text-7xl tracking-tight text-[#f5efe3] leading-[1.02] drop-shadow-[0_3px_22px_rgba(0,0,0,0.95)]">
                  {project.title}
                </h1>
                <p className="font-serif italic text-xl sm:text-2xl text-[#efe5d0]/95 max-w-3xl leading-snug drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                  {project.subtitle}
                </p>
              </div>

              <div
                className="relative z-10 h-px w-36 bg-gradient-to-r from-[#d3ac64]/90 to-transparent"
                aria-hidden="true"
              />

              {/* Action Links — Blended atelier gallery buttons */}
              <div className="relative z-10 flex flex-wrap items-center gap-4 pt-2">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group gallery-btn-primary font-mono text-xs uppercase tracking-[0.18em] px-5 py-2.5 font-medium flex items-center gap-2.5 rounded-[1px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#d3ac64]"
                  >
                    <span className="text-[#d3ac64] text-[9px]" aria-hidden="true">
                      ◆
                    </span>
                    <span>Live Application</span>
                    <span
                      className="text-[#d3ac64] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                )}

                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group gallery-btn-secondary font-mono text-xs uppercase tracking-[0.18em] px-4 py-2.5 flex items-center gap-2 rounded-[1px] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
                  >
                    <span>GitHub Repository</span>
                    <span
                      className="text-[#d3ac64] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                )}

                {project.links.docs && (
                  <a
                    href={project.links.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group gallery-btn-secondary font-mono text-xs uppercase tracking-[0.18em] px-4 py-2.5 flex items-center gap-2 rounded-[1px] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
                  >
                    <span>Interactive API Docs</span>
                    <span
                      className="text-[#d3ac64] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                )}

                {!project.links.github && !project.links.live && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#e6dcc8]/80 pl-3 border-l border-[#d3ac64]/55 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                    Private / Verified Showcase Build
                  </span>
                )}
              </div>
            </header>
          </Reveal>

          {/* 2. Visual / Architecture Screenshot Plate */}
          <Reveal delayMs={80}>
            <section aria-label="System Visual Preview">
              <ProjectImagePlaceholder
                title={project.title}
                category={project.category}
                src={project.screenshot?.src}
                alt={project.screenshot?.alt || `${project.title} Interface`}
                caption={project.screenshot?.caption}
              />
            </section>
          </Reveal>

          {/* Reported Evaluation Metrics (if present) */}
          {project.metrics && project.metrics.length > 0 && (
            <Reveal delayMs={100}>
              <section className="relative space-y-6 pt-10 border-t border-[#d3ac64]/28">
                <div
                  className="absolute inset-0 -mx-4 sm:-mx-8 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 55%, rgba(14, 11, 8, 0.72) 0%, rgba(14, 11, 8, 0.35) 60%, transparent 90%)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 font-mono text-xs uppercase tracking-[0.2em] text-[#d3ac64] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Reported Model Evaluation
                </div>

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {project.metrics.map((m) => (
                    <div
                      key={m.value}
                      className="pl-4 border-l border-[#d3ac64]/60 bg-gradient-to-r from-[#0e0b08]/55 to-transparent py-1.5 pr-2"
                    >
                      <div className="font-serif font-semibold text-3xl sm:text-4xl text-[#d3ac64] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                        {m.metric}
                      </div>
                      <div className="font-mono text-xs text-[#f5efe3] uppercase tracking-wider mt-1.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                        {m.value}
                      </div>
                      {m.context && (
                        <div className="text-xs text-[#e6dcc8]/85 mt-2 font-light leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                          {m.context}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>
          )}

          {/* 3. Problem Statement & Overview */}
          <Reveal delayMs={80}>
            <section className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-t border-[#d3ac64]/28 pt-12">
              <div
                className="absolute inset-0 -mx-4 sm:-mx-8 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 56% 50%, rgba(14, 11, 8, 0.76) 0%, rgba(14, 11, 8, 0.42) 58%, transparent 90%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 md:col-span-4 space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d3ac64] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Context &amp; Problem
                </span>
                <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#f5efe3] drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
                  Problem Statement
                </h2>
              </div>

              <div className="relative z-10 md:col-span-8 space-y-6">
                <p className="text-base sm:text-lg text-[#f5efe3] font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                  {project.problemStatement}
                </p>
                <div className="space-y-4">
                  {project.fullDescription.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15px] text-[#e6dcc8]/90 font-light leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          </Reveal>

          {/* 4. Solution & Architecture Highlights */}
          <Reveal delayMs={80}>
            <section className="relative space-y-10 border-t border-[#d3ac64]/28 pt-12">
              <div
                className="absolute inset-0 -mx-4 sm:-mx-8 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 52%, rgba(14, 11, 8, 0.76) 0%, rgba(14, 11, 8, 0.44) 60%, transparent 92%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d3ac64] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Systems Engineering
                </span>
                <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#f5efe3] drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
                  Solution &amp; Architectural Design
                </h2>
              </div>

              {/* Architecture Highlights — Open hairline columns */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-7">
                {project.architectureHighlights.map((highlight, idx) => (
                  <div
                    key={highlight.label}
                    className="pt-4 pl-4 border-t border-[#d3ac64]/45 border-l border-[#d3ac64]/35 bg-gradient-to-br from-[#0e0b08]/55 via-[#0e0b08]/25 to-transparent pr-2 pb-2 space-y-2.5"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#d3ac64] font-semibold block drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                      0{idx + 1} · {highlight.label}
                    </span>
                    <p className="text-sm text-[#e6dcc8]/90 font-light leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.95)]">
                      {highlight.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Architectural Breakdown — Unboxed numbered editorial ledger */}
              <div className="relative z-10 pt-8 border-t border-[#d3ac64]/20 space-y-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#d3ac64] drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  Architectural Breakdown
                </h3>
                <ul className="space-y-4">
                  {project.solutionArchitecture.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#e6dcc8]/92 font-light leading-relaxed pl-4 border-l border-[#d3ac64]/35 drop-shadow-[0_1px_10px_rgba(0,0,0,0.95)]"
                    >
                      <span className="font-mono text-xs text-[#d3ac64] mt-0.5 shrink-0">
                        [{idx + 1}]
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Reveal>

          {/* 5. Key Features Taxonomy */}
          <Reveal delayMs={80}>
            <section className="relative space-y-8 border-t border-[#d3ac64]/28 pt-12">
              <div
                className="absolute inset-0 -mx-4 sm:-mx-8 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 55%, rgba(14, 11, 8, 0.76) 0%, rgba(14, 11, 8, 0.42) 60%, transparent 92%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d3ac64] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Capabilities
                </span>
                <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#f5efe3] drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
                  Key Features
                </h2>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
                {project.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="pb-3.5 border-b border-[#d3ac64]/20 flex items-start gap-3.5"
                  >
                    <span className="font-mono text-xs text-[#d3ac64]/90 mt-0.5 shrink-0 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                      {idx < 9 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <span className="text-sm text-[#f5efe3]/92 font-light leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.95)]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 6. Technology Stack Breakdown */}
          <Reveal delayMs={80}>
            <section className="relative space-y-8 border-t border-[#d3ac64]/28 pt-12">
              <div
                className="absolute inset-0 -mx-4 sm:-mx-8 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 55%, rgba(14, 11, 8, 0.76) 0%, rgba(14, 11, 8, 0.42) 60%, transparent 92%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d3ac64] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Technology Stack
                </span>
                <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#f5efe3] drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
                  Components &amp; Libraries
                </h2>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {stackGroups.map((group) => (
                  <div
                    key={group.label}
                    className="pt-4 border-t border-[#d3ac64]/45 space-y-3 bg-gradient-to-b from-[#0e0b08]/45 to-transparent pr-2"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d3ac64] drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                      {group.label}
                    </p>
                    <ul className="space-y-2 font-mono text-xs text-[#f5efe3]">
                      {group.items!.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]"
                        >
                          <span
                            className="w-1 h-1 bg-[#d3ac64]/75 inline-block shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 7. Engineering Challenges & Design Decisions */}
          <Reveal delayMs={80}>
            <section className="relative space-y-8 border-t border-[#d3ac64]/28 pt-12">
              <div
                className="absolute inset-0 -mx-4 sm:-mx-8 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 55%, rgba(14, 11, 8, 0.76) 0%, rgba(14, 11, 8, 0.44) 60%, transparent 92%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d3ac64] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Reflections
                </span>
                <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#f5efe3] drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
                  Engineering Challenges &amp; Design Decisions
                </h2>
              </div>

              <div className="relative z-10 space-y-5">
                {project.engineeringChallenges.map((challenge, idx) => (
                  <div
                    key={idx}
                    className="pl-5 border-l-2 border-[#d3ac64]/75 bg-gradient-to-r from-[#0e0b08]/60 via-[#0e0b08]/25 to-transparent py-2 pr-3"
                  >
                    <p className="text-sm sm:text-[15px] text-[#e6dcc8]/95 leading-relaxed font-light drop-shadow-[0_1px_10px_rgba(0,0,0,0.95)]">
                      {challenge}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* Bottom Navigation & Fresco Credit */}
          <footer className="pt-10 border-t border-[#d3ac64]/28 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#discovery"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f5efe3] hover:text-[#d3ac64] transition-colors py-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#d3ac64]"
            >
              <span>← Return to The Discovery</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-[#d8ceb8]/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
              <span>Plate IV · {discoveryChapter.painting.title}</span>
              <span className="text-[#d3ac64]" aria-hidden="true">
                —
              </span>
              <span className="text-[#e6dcc8]">
                {discoveryChapter.painting.artist} ({discoveryChapter.painting.year})
              </span>
            </div>
          </footer>
        </article>
      </main>

      <Footer />
    </div>
  );
}
