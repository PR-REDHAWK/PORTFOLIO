"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { exhibitionChapters } from "@/data/exhibition";
import { useExhibition } from "@/components/exhibition/ExhibitionContext";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { activeChapter, scrollToChapter } = useExhibition();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    isAvailable: boolean
  ) => {
    if (!isAvailable) {
      e.preventDefault();
      return;
    }

    setMobileMenuOpen(false);

    if (isHome) {
      e.preventDefault();
      scrollToChapter(sectionId);
    }
  };

  const isCondensed = scrolled || mobileMenuOpen || !isHome;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Feathered atmospheric canopy — fades smoothly into the painting with zero boxy cutoff */}
      <div
        className={`absolute inset-x-0 top-0 pointer-events-none transition-all duration-500 ${
          mobileMenuOpen
            ? "h-20 bg-[#0b0a08]/95"
            : isCondensed
            ? "h-24 bg-gradient-to-b from-[#0b0a08]/88 via-[#0b0a08]/55 to-transparent"
            : "h-24 bg-gradient-to-b from-[#0b0a08]/55 via-[#0b0a08]/20 to-transparent"
        }`}
        aria-hidden="true"
      />

      <div
        className={`relative z-10 max-w-7xl mx-auto px-6 flex items-center justify-between gap-4 pointer-events-auto transition-all duration-500 ${
          isCondensed ? "py-3.5" : "py-5"
        }`}
      >
        {/* Curatorial Wordmark */}
        <div className="flex items-center gap-4 shrink-0">
          <Link
            href="/#beginning"
            onClick={(e) => handleNavClick(e, "beginning", true)}
            className="flex items-center gap-2.5 group focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold rounded-xs py-0.5 whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
          >
            <span
              className="text-gallery-gold text-[10px] leading-none transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            >
              ◆
            </span>
            <span className="font-serif text-lg sm:text-xl tracking-wide text-gallery-ivory font-semibold whitespace-nowrap">
              {siteConfig.name}
            </span>
          </Link>

          {isHome && (
            <div className="hidden 2xl:flex items-center gap-2 pl-4 border-l border-gallery-gold/30 whitespace-nowrap drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-gallery-gold">
                {activeChapter.number}
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-gallery-ivory/80">
                {activeChapter.title}
              </span>
            </div>
          )}
        </div>

        {/* Desktop Exhibition Navigation */}
        <nav
          aria-label="Exhibition navigation"
          className="hidden md:flex items-center gap-5 lg:gap-6"
        >
          <ul className="flex items-center gap-4 lg:gap-6">
            {siteConfig.navItems.map((item, idx) => {
              const isCurrent = isHome && activeChapter.index === idx;
              return (
                <li key={item.sectionId} className="shrink-0">
                  <Link
                    href={item.href}
                    onClick={(e) =>
                      handleNavClick(e, item.sectionId, item.isAvailable)
                    }
                    aria-current={isCurrent ? "location" : undefined}
                    className={`font-mono text-[11px] tracking-[0.14em] uppercase transition-colors py-1 relative group focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold rounded-xs flex items-center gap-1.5 whitespace-nowrap drop-shadow-[0_1px_10px_rgba(0,0,0,0.95)] ${
                      isCurrent
                        ? "text-gallery-ivory"
                        : "text-gallery-ivory/70 hover:text-gallery-ivory"
                    }`}
                  >
                    <span
                      className={`text-[9px] transition-colors ${
                        isCurrent
                          ? "text-gallery-gold"
                          : "text-gallery-gold/65 group-hover:text-gallery-gold"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span>
                      {exhibitionChapters[idx]?.shortTitle ?? item.shortLabel}
                    </span>
                    <span
                      className={`absolute bottom-0 left-0 h-px bg-gallery-gold transition-all duration-300 ${
                        isCurrent ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Museum Catalogue Resume Action */}
          <div className="pl-4 border-l border-gallery-gold/30">
            {siteConfig.contact.resume.isAvailable ? (
              <a
                href={siteConfig.contact.resume.path}
                download="Priyanshu_Panwar_Resume.pdf"
                className="group gallery-btn-secondary font-mono text-[11px] tracking-[0.18em] uppercase px-3.5 py-1.5 flex items-center gap-1.5 rounded-[1px] focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
              >
                <span>Resume</span>
                <span
                  className="text-gallery-gold transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                >
                  ↓
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="font-mono text-[11px] tracking-[0.18em] uppercase px-3.5 py-1.5 border border-border/60 text-text-secondary/40 cursor-not-allowed flex items-center gap-1.5 rounded-[1px]"
                title="Resume PDF pending publication"
              >
                <span>Resume</span>
              </button>
            )}
          </div>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-3 drop-shadow-[0_1px_10px_rgba(0,0,0,0.95)]">
          {isHome && (
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-gallery-gold">
              {activeChapter.number} / 06
            </span>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? "Close exhibition menu" : "Open exhibition menu"
            }
            className="gallery-btn-wipe p-2 -mr-2 text-gallery-ivory border border-gallery-gold/25 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold rounded-[1px] cursor-pointer"
          >
            <div className="w-5 h-4 flex flex-col justify-between relative">
              <span
                className={`w-full h-px bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-[7.5px]" : ""
                }`}
              />
              <span
                className={`w-full h-px bg-current transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`w-full h-px bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[7.5px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Exhibition Index */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 top-[56px] bg-[#0b0a08]/95 backdrop-blur-xl border-t border-gallery-gold/20 z-40 flex flex-col justify-between px-6 py-8 md:hidden overflow-y-auto pointer-events-auto"
        >
          <nav aria-label="Mobile exhibition index" className="space-y-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-gallery-gold flex items-center gap-2">
              <span aria-hidden="true">◆</span>
              Exhibition Catalogue
            </div>
            <ul className="space-y-3">
              {exhibitionChapters.map((chapter) => {
                const isCurrent = isHome && activeChapter.index === chapter.index;
                return (
                  <li
                    key={chapter.id}
                    className="border-b border-gallery-gold/15 pb-3"
                  >
                    <Link
                      href={`/#${chapter.id}`}
                      onClick={(e) => handleNavClick(e, chapter.id, true)}
                      className="flex items-center justify-between gap-4 py-1 group"
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] text-gallery-gold">
                            {chapter.number}
                          </span>
                          <span
                            className={`font-serif text-xl tracking-wide transition-colors ${
                              isCurrent
                                ? "text-gallery-gold"
                                : "text-gallery-ivory group-hover:text-gallery-gold"
                            }`}
                          >
                            {chapter.title}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] tracking-[0.12em] text-gallery-stone/70 mt-0.5 pl-6">
                          {chapter.painting.title} · {chapter.painting.artist}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-gallery-gold">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="pt-6 border-t border-gallery-gold/20 space-y-4">
            {siteConfig.contact.resume.isAvailable && (
              <a
                href={siteConfig.contact.resume.path}
                download="Priyanshu_Panwar_Resume.pdf"
                className="w-full gallery-btn-primary font-mono text-xs tracking-[0.18em] uppercase py-3 font-medium flex items-center justify-center gap-2 rounded-[1px]"
              >
                <span className="text-gallery-gold text-[9px]" aria-hidden="true">
                  ◆
                </span>
                <span>Download Resume (PDF)</span>
                <span className="text-gallery-gold" aria-hidden="true">
                  ↓
                </span>
              </a>
            )}
            <div className="flex items-center justify-between text-[11px] font-mono text-gallery-stone/70">
              <span>{siteConfig.role}</span>
              <span>{siteConfig.location}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
