import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProjectImagePlaceholder } from "@/components/projects/ProjectImagePlaceholder";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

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

  return (
    <div className="min-h-screen flex flex-col bg-gallery-obsidian text-gallery-ivory">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36 pb-24 px-6 relative overflow-hidden">
        {/* Subtle Warm Museum Radial Glow */}
        <div
          className="absolute top-24 right-1/4 w-96 h-96 bg-gallery-gold/[0.04] blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <article className="max-w-5xl mx-auto w-full relative z-10 space-y-16">
          {/* Back Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gallery-gold/20">
            <Link
              href="/#discovery"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gallery-stone hover:text-gallery-ivory transition-colors py-1 group focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold rounded-xs"
            >
              <span className="text-gallery-gold transition-transform duration-200 group-hover:-translate-x-1">
                ←
              </span>
              <span>Back to The Discovery</span>
            </Link>

            <span className="font-mono text-xs uppercase tracking-[0.18em] text-gallery-gold flex items-center gap-2">
              <span className="text-[9px]" aria-hidden="true">
                ◆
              </span>
              {project.category}
            </span>
          </div>

          {/* 1. Project Header & Title */}
          <header className="space-y-6">
            <div className="space-y-4">
              <h1 className="font-serif font-semibold text-5xl sm:text-6xl md:text-7xl tracking-tight text-gallery-ivory leading-[1.02]">
                {project.title}
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-gallery-parchment/90 max-w-3xl leading-snug">
                {project.subtitle}
              </p>
            </div>

            <div className="gallery-hairline w-36" aria-hidden="true" />

            {/* Quick Action Link Pills */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.18em] px-5 py-2.5 bg-gallery-gold text-gallery-obsidian font-medium hover:bg-gallery-ivory transition-colors flex items-center gap-2 rounded-[1px]"
                >
                  <span>Live Application</span>
                  <span>↗</span>
                </a>
              )}

              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.18em] px-5 py-2.5 border border-gallery-gold/35 bg-[#15120d] hover:border-gallery-gold transition-colors flex items-center gap-2 text-gallery-ivory rounded-[1px]"
                >
                  <span>GitHub Repository</span>
                  <span>↗</span>
                </a>
              )}

              {project.links.docs && (
                <a
                  href={project.links.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.18em] px-5 py-2.5 border border-gallery-gold/25 bg-[#15120d] hover:border-gallery-gold transition-colors flex items-center gap-2 text-gallery-stone hover:text-gallery-ivory rounded-[1px]"
                >
                  <span>Interactive API Docs</span>
                  <span>↗</span>
                </a>
              )}

              {!project.links.github && !project.links.live && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-gallery-stone/70 px-3.5 py-1.5 border border-gallery-gold/20 bg-[#15120d]/60">
                  Private / Verified Showcase Build
                </span>
              )}
            </div>
          </header>

          {/* 2. Visual / Architecture Screenshot Console */}
          <section aria-label="System Visual Preview">
            <ProjectImagePlaceholder
              title={project.title}
              category={project.category}
              src={project.screenshot?.src}
              alt={project.screenshot?.alt || `${project.title} Interface`}
              caption={project.screenshot?.caption}
            />
          </section>

          {/* Reported Evaluation Metrics (if present) */}
          {project.metrics && project.metrics.length > 0 && (
            <section className="space-y-4">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-gallery-gold flex items-center gap-2">
                <span className="text-[9px]" aria-hidden="true">
                  ◆
                </span>
                Reported Model Evaluation
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {project.metrics.map((m) => (
                  <div
                    key={m.value}
                    className="p-5 border border-gallery-gold/25 bg-[#15120d]"
                  >
                    <div className="font-serif font-semibold text-3xl text-gallery-gold">
                      {m.metric}
                    </div>
                    <div className="font-mono text-xs text-gallery-ivory uppercase tracking-wider mt-1">
                      {m.value}
                    </div>
                    {m.context && (
                      <div className="text-xs text-gallery-stone/80 mt-2 font-light leading-relaxed">
                        {m.context}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 3. Problem Statement & Overview */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-t border-gallery-gold/18 pt-12">
            <div className="md:col-span-4 space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-gold flex items-center gap-2">
                <span className="text-[9px]" aria-hidden="true">
                  ◆
                </span>
                Context &amp; Problem
              </span>
              <h2 className="font-serif font-semibold text-3xl text-gallery-ivory">
                Problem Statement
              </h2>
            </div>
            <div className="md:col-span-8 space-y-6">
              <p className="text-base sm:text-lg text-gallery-parchment font-light leading-relaxed">
                {project.problemStatement}
              </p>
              <div className="space-y-4">
                {project.fullDescription.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-gallery-stone font-light leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Solution & Architecture Highlights */}
          <section className="space-y-8 border-t border-gallery-gold/18 pt-12">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-gold flex items-center gap-2">
                <span className="text-[9px]" aria-hidden="true">
                  ◆
                </span>
                Systems Engineering
              </span>
              <h2 className="font-serif font-semibold text-3xl text-gallery-ivory">
                Solution &amp; Architectural Design
              </h2>
            </div>

            {/* Architecture Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.architectureHighlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="p-6 border border-gallery-gold/22 border-t-2 border-t-gallery-gold/55 bg-[#15120d] space-y-3"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-gallery-gold font-semibold block">
                    {highlight.label}
                  </span>
                  <p className="text-sm text-gallery-stone font-light leading-relaxed">
                    {highlight.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Architecture Walkthrough Details */}
            <div className="p-6 sm:p-8 border border-gallery-gold/20 bg-[#14110d]/70 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-gallery-gold">
                Architectural Breakdown
              </h3>
              <ul className="space-y-3">
                {project.solutionArchitecture.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-gallery-stone font-light"
                  >
                    <span className="font-mono text-xs text-gallery-gold mt-0.5">
                      [{idx + 1}]
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 5. Key Features Taxonomy */}
          <section className="space-y-6 border-t border-gallery-gold/18 pt-12">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-gold flex items-center gap-2">
                <span className="text-[9px]" aria-hidden="true">
                  ◆
                </span>
                Capabilities
              </span>
              <h2 className="font-serif font-semibold text-3xl text-gallery-ivory">
                Key Features
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-gallery-gold/18 bg-[#15120d] flex items-start gap-3"
                >
                  <span className="font-mono text-xs text-gallery-gold/80">
                    {idx < 9 ? `0${idx + 1}` : idx + 1}
                  </span>
                  <span className="text-sm text-gallery-ivory/90 font-light">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Technology Stack Breakdown */}
          <section className="space-y-6 border-t border-gallery-gold/18 pt-12">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-gold flex items-center gap-2">
                <span className="text-[9px]" aria-hidden="true">
                  ◆
                </span>
                Technology Stack
              </span>
              <h2 className="font-serif font-semibold text-3xl text-gallery-ivory">
                Components &amp; Libraries
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {project.technologyStack.aiMl && (
                <div className="p-5 border border-gallery-gold/20 bg-[#15120d] space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-gallery-gold">
                    AI &amp; Intelligence
                  </p>
                  <ul className="space-y-1.5 font-mono text-xs text-gallery-ivory">
                    {project.technologyStack.aiMl.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-gallery-gold/60 inline-block" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologyStack.backend && (
                <div className="p-5 border border-gallery-gold/20 bg-[#15120d] space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-gallery-gold">
                    Backend &amp; Services
                  </p>
                  <ul className="space-y-1.5 font-mono text-xs text-gallery-ivory">
                    {project.technologyStack.backend.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-gallery-gold/60 inline-block" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologyStack.frontend && (
                <div className="p-5 border border-gallery-gold/20 bg-[#15120d] space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-gallery-gold">
                    Frontend &amp; Client
                  </p>
                  <ul className="space-y-1.5 font-mono text-xs text-gallery-ivory">
                    {project.technologyStack.frontend.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-gallery-gold/60 inline-block" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologyStack.database && (
                <div className="p-5 border border-gallery-gold/20 bg-[#15120d] space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-gallery-gold">
                    Database &amp; Storage
                  </p>
                  <ul className="space-y-1.5 font-mono text-xs text-gallery-ivory">
                    {project.technologyStack.database.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-gallery-gold/60 inline-block" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* 7. Engineering Challenges & Design Decisions */}
          <section className="space-y-6 border-t border-gallery-gold/18 pt-12">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-gold flex items-center gap-2">
                <span className="text-[9px]" aria-hidden="true">
                  ◆
                </span>
                Reflections
              </span>
              <h2 className="font-serif font-semibold text-3xl text-gallery-ivory">
                Engineering Challenges &amp; Design Decisions
              </h2>
            </div>

            <div className="space-y-4">
              {project.engineeringChallenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="p-5 border-l-2 border-gallery-gold border-y border-r border-gallery-gold/18 bg-[#15120d]/70"
                >
                  <p className="text-sm sm:text-base text-gallery-stone leading-relaxed font-light">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Navigation */}
          <footer className="pt-12 border-t border-gallery-gold/20 flex items-center justify-between">
            <Link
              href="/#discovery"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gallery-ivory hover:text-gallery-gold transition-colors py-2 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
            >
              <span>← Return to The Discovery</span>
            </Link>

            <span className="font-mono text-[11px] text-gallery-stone/60 uppercase">
              Exhibition Monograph
            </span>
          </footer>
        </article>
      </main>

      <Footer />
    </div>
  );
}
