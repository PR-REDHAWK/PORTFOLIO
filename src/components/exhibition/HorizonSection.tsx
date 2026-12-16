import { siteConfig } from "@/data/site";
import { exhibitionChapters } from "@/data/exhibition";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export function HorizonSection() {
  const chapter = exhibitionChapters[5];
  const { contact } = siteConfig;

  return (
    <section
      id={chapter.id}
      data-exhibition-index={chapter.index}
      aria-labelledby="horizon-heading"
      className="relative z-10 w-full min-h-[100svh] px-6 sm:px-10 xl:pr-20 py-28 sm:py-32 overflow-hidden scroll-mt-16"
    >
      {/* Legacy #contact anchor alias */}
      <span id="contact" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full space-y-14 sm:space-y-16">
        {/* Closing Chapter Header — Kept compact and open so Van Gogh's swirling sky dominates */}
        <Reveal>
          <div className="bg-[#091222]/76 backdrop-blur-sm border border-[#e2be67]/22 p-6 sm:p-9 shadow-[0_18px_50px_rgba(0,0,0,0.45)] max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="text-[#e2be67] text-[10px] leading-none"
                aria-hidden="true"
              >
                ◆
              </span>
              <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#e2be67]">
                {chapter.number} — {chapter.title}
              </span>
              <span className="w-6 h-px bg-[#e2be67]/35" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#c0cde0]/80">
                {chapter.roleLabel}
              </span>
            </div>

            <h2
              id="horizon-heading"
              className="font-serif font-semibold text-4xl sm:text-5xl md:text-[54px] tracking-tight text-[#f3f1ea] leading-[1.04]"
            >
              Every exhibition closes where the next work begins.
            </h2>

            <div
              className="h-px w-28 bg-gradient-to-r from-[#e2be67]/75 to-transparent"
              aria-hidden="true"
            />

            <p className="text-sm sm:text-base text-[#c0cde0] font-light leading-relaxed">
              Have an interesting project in mind? Whether it&apos;s an engineering opportunity, a technical collaboration, or simply a conversation about systems and software, I&apos;d love to hear from you.
            </p>
          </div>
        </Reveal>

        {/* Nocturnal Two-Column Closing Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Channels, Socials & Resume (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Electronic Mail */}
            <Reveal delayMs={100}>
              <div className="bg-[#091222]/80 backdrop-blur-sm border border-[#e2be67]/22 p-6 space-y-3 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e2be67] flex items-center gap-2">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Electronic Mail
                </span>

                {contact.email ? (
                  <div>
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-serif text-xl sm:text-2xl text-[#f3f1ea] hover:text-[#e2be67] transition-colors block break-all focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#e2be67]"
                    >
                      {contact.email}
                    </a>
                    <p className="text-xs text-[#c0cde0]/75 mt-1 font-light">
                      Direct correspondence for engineering roles and collaborations.
                    </p>
                  </div>
                ) : (
                  <p className="font-mono text-xs text-[#c0cde0]/60">
                    Email link on request
                  </p>
                )}
              </div>
            </Reveal>

            {/* Social Channels */}
            <Reveal delayMs={160}>
              <div className="bg-[#091222]/80 backdrop-blur-sm border border-[#e2be67]/22 p-6 space-y-4 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e2be67] flex items-center gap-2">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Developer Channels
                </span>

                <ul className="space-y-3 font-mono text-xs">
                  {contact.socials.map((social) => (
                    <li
                      key={social.platform}
                      className="flex items-center justify-between pb-2.5 border-b border-[#e2be67]/15 last:border-b-0 last:pb-0"
                    >
                      <span className="text-[#c0cde0]/80">{social.label}</span>
                      {social.isAvailable && social.url ? (
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#f3f1ea] hover:text-[#e2be67] transition-colors inline-flex items-center gap-1.5 group focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#e2be67]"
                        >
                          <span>{social.username || "View Profile"}</span>
                          <span
                            className="text-[#e2be67] transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          >
                            ↗
                          </span>
                        </a>
                      ) : (
                        <span className="text-[#c0cde0]/50 text-[11px]">
                          {social.note || "Available on request"}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Curriculum Vitae */}
            <Reveal delayMs={220}>
              <div className="bg-[#091222]/80 backdrop-blur-sm border border-[#e2be67]/22 p-6 space-y-4 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e2be67] flex items-center gap-2">
                  <span className="text-[9px]" aria-hidden="true">
                    ◆
                  </span>
                  Curriculum Vitae
                </span>

                <p className="text-xs text-[#c0cde0]/80 font-light leading-relaxed">
                  Complete summary of academic background, systems work, and technical achievements.
                </p>

                {contact.resume.isAvailable ? (
                  <a
                    href={contact.resume.path}
                    download="Priyanshu_Panwar_Resume.pdf"
                    className="font-mono text-xs uppercase tracking-[0.18em] px-4 py-3 bg-[#e2be67] hover:bg-[#f3f1ea] text-[#08101e] font-semibold transition-colors flex items-center justify-center gap-2 rounded-[1px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#f3f1ea]"
                  >
                    <span>Download Resume (PDF)</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                ) : (
                  <div className="p-3 bg-[#070e1b]/80 border border-[#e2be67]/20 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#c0cde0]/60 uppercase">
                      Resume Document
                    </span>
                    <span className="text-[10px] px-2 py-0.5 border border-[#e2be67]/25 text-[#c0cde0]/60">
                      PDF Pending
                    </span>
                  </div>
                )}
              </div>
            </Reveal>

            {/* Location & Plate VI Plaque */}
            <Reveal delayMs={260}>
              <div className="flex items-center justify-between gap-4 p-4 bg-[#091222]/74 backdrop-blur-xs border border-[#e2be67]/20">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#e2be67]">
                    Plate {chapter.roman} · {chapter.painting.year}
                  </p>
                  <p className="font-serif italic text-sm text-[#f3f1ea]">
                    {chapter.painting.title}
                  </p>
                  <p className="font-mono text-[10px] text-[#c0cde0]/70 mt-0.5">
                    {contact.location}
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#c0cde0]/80 text-right">
                  {chapter.painting.artist}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <Reveal delayMs={150}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
