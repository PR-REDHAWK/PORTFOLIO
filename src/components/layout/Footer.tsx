"use client";

import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  const currentYear = siteConfig.year;

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer className="w-full border-t border-gallery-gold/20 bg-gallery-obsidian/94 backdrop-blur-md mt-auto relative z-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12 sm:py-16 space-y-10">
        {/* Top Tier: Curatorial Brand, Exhibition Index, Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 items-start">
          {/* Brand & Closing Statement (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span
                className="text-gallery-gold text-[10px] leading-none"
                aria-hidden="true"
              >
                ◆
              </span>
              <span className="font-serif text-lg tracking-wide text-gallery-ivory font-semibold">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gallery-stone/80 font-light leading-relaxed max-w-sm">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Exhibition Shortcuts (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gallery-gold block">
              Exhibition Index
            </span>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs">
              {siteConfig.navItems.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="text-gallery-stone/85 hover:text-gallery-gold transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
                  >
                    {item.number} · {item.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels & Return to Entrance (3 cols) */}
          <div className="md:col-span-3 space-y-3 sm:text-right">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gallery-gold block sm:text-right">
              Channels
            </span>
            <div className="flex flex-col sm:items-end gap-2 font-mono text-xs">
              {siteConfig.contact.socials
                .filter((s) => s.isAvailable && s.url)
                .map((social) => (
                  <a
                    key={social.platform}
                    href={social.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gallery-stone hover:text-gallery-ivory transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{social.label}</span>
                    <span
                      className="text-gallery-gold transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                ))}

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Return to top of exhibition"
                className="gallery-btn-secondary mt-1 px-3.5 py-2 rounded-[1px] text-gallery-gold sm:self-end inline-flex items-center sm:justify-end gap-1.5 cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
              >
                <span>Return to Entrance</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Tier: Copyright & Curatorial Signoff */}
        <div className="pt-8 border-t border-gallery-gold/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-gallery-stone/70">
          <p className="tracking-[0.14em]">
            © {currentYear} {siteConfig.name} · All rights reserved.
          </p>

          <div className="flex items-center gap-2 tracking-[0.18em] text-[10px] uppercase">
            <span className="text-gallery-gold" aria-hidden="true">
              ◆
            </span>
            <span>Six-Chapter Software Exhibition</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
