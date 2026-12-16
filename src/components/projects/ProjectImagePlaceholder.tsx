import Image from "next/image";

interface ProjectImagePlaceholderProps {
  title: string;
  category: string;
  src?: string | null;
  alt: string;
  caption?: string;
  className?: string;
}

export function ProjectImagePlaceholder({
  title,
  category,
  src,
  alt,
  caption,
  className = "",
}: ProjectImagePlaceholderProps) {
  if (src) {
    return (
      <figure
        className={`relative overflow-hidden border border-[#d3ac64]/30 bg-[#0e0b08]/60 backdrop-blur-[2px] flex flex-col shadow-[0_22px_55px_rgba(0,0,0,0.6)] ${className}`}
      >
        <div className="relative w-full bg-[#0d0b09]/90 flex items-center justify-center overflow-hidden">
          <Image
            src={src}
            alt={alt}
            width={1800}
            height={900}
            className="w-full h-auto object-contain block transition-transform duration-700 ease-out group-hover:scale-[1.015]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
            priority={false}
          />
        </div>
        {caption && (
          <figcaption className="px-4 py-3 bg-gradient-to-t from-[#0d0a07]/90 via-[#120e0a]/78 to-[#120e0a]/65 border-t border-[#d3ac64]/22 text-[11px] font-mono text-[#e6dcc8]/85 leading-relaxed">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border border-[#d3ac64]/28 bg-[#120f0b]/65 backdrop-blur-[3px] aspect-16/9 flex flex-col justify-between p-6 sm:p-8 select-none transition-colors shadow-[0_18px_45px_rgba(0,0,0,0.5)] ${className}`}
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#F5EFE3 1px, transparent 1px), linear-gradient(90deg, #F5EFE3 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between pb-3 border-b border-gallery-gold/18 text-[10px] font-mono tracking-widest text-gallery-stone/75 uppercase">
        <span className="flex items-center gap-2">
          <span className="text-gallery-gold" aria-hidden="true">
            ◆
          </span>
          {category}
        </span>
        <span className="px-1.5 py-0.5 border border-gallery-gold/25 bg-[#0e0c09]/60 text-[9px]">
          Archival Plate
        </span>
      </div>

      <div className="relative z-10 my-auto py-6 flex flex-col items-center justify-center text-center">
        <p className="font-serif italic text-xl text-gallery-ivory tracking-wide">
          {title} Visual Folio
        </p>
        <p className="font-mono text-xs text-gallery-stone/70 mt-1 max-w-sm">
          System telemetry &amp; interface documentation
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-gallery-gold/18 text-[10px] font-mono tracking-wider text-gallery-stone/60">
        <span>Configurable Visual Plate</span>
        <span className="text-gallery-gold/80">ARCHIVED</span>
      </div>
    </div>
  );
}
