"use client";

import Image from "next/image";
import {
  CSSProperties,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { exhibitionChapters } from "@/data/exhibition";
import { useExhibitionActions } from "./ExhibitionContext";

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

export function GalleryBackdrop() {
  const { setActiveIndex } = useExhibitionActions();

  // Mount Chapter 01 initially; Chapter 02 mounts softly right after paint,
  // and subsequent chapters mount dynamically before their transition begins.
  const [mountedIndices, setMountedIndices] = useState<number[]>([0]);
  const [erroredIndices, setErroredIndices] = useState<Record<number, boolean>>({});

  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const loadedRef = useRef<Record<number, boolean>>({});
  const lastDominantRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastFrameStateRef = useRef<{
    baseIdx: number;
    nextIdx: number;
    blend: number;
  }>({ baseIdx: 0, nextIdx: 1, blend: 0 });

  const ensureMounted = useCallback((indices: number[]) => {
    setMountedIndices((prev) => {
      const additions = indices.filter(
        (idx) =>
          idx >= 0 &&
          idx < exhibitionChapters.length &&
          !prev.includes(idx)
      );
      if (additions.length === 0) return prev;
      return [...prev, ...additions].sort((a, b) => a - b);
    });
  }, []);

  const applyLayerStyles = useCallback(
    (baseIdx: number, nextIdx: number, blend: number, reducedMotion: boolean) => {
      exhibitionChapters.forEach((_, idx) => {
        const el = layerRefs.current[idx];
        if (!el) return;

        if (idx === baseIdx && baseIdx === nextIdx) {
          el.style.opacity = "1";
          el.style.visibility = "visible";
          el.style.zIndex = "1";
          el.style.transform = "scale(1)";
        } else if (idx === baseIdx) {
          const baseScale = reducedMotion ? 1 : 1 + blend * 0.032;
          el.style.opacity = "1";
          el.style.visibility = "visible";
          el.style.zIndex = "1";
          el.style.transform = `scale(${baseScale.toFixed(4)})`;
        } else if (idx === nextIdx) {
          const isReady = Boolean(loadedRef.current[idx]);
          const incomingOpacity = isReady ? blend : 0;
          const incomingScale = reducedMotion ? 1 : 1.038 - blend * 0.038;
          el.style.opacity = incomingOpacity.toFixed(4);
          el.style.visibility = "visible";
          el.style.zIndex = "2";
          el.style.transform = `scale(${incomingScale.toFixed(4)})`;
        } else {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.zIndex = "0";
          el.style.transform = "scale(1)";
        }
      });
    },
    []
  );

  const updateSceneFromScroll = useCallback(() => {
    rafRef.current = null;
    if (typeof window === "undefined") return;

    const sectionEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-exhibition-index]")
    ).sort(
      (a, b) =>
        Number(a.dataset.exhibitionIndex ?? 0) -
        Number(b.dataset.exhibitionIndex ?? 0)
    );

    if (sectionEls.length === 0) return;

    const vh = window.innerHeight || 800;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const startTop = vh * 0.95;
    const endTop = vh * 0.15;

    let baseIdx = 0;
    for (let i = 0; i < sectionEls.length; i++) {
      const rect = sectionEls[i].getBoundingClientRect();
      if (rect.top <= endTop) {
        baseIdx = Number(sectionEls[i].dataset.exhibitionIndex ?? i);
      }
    }

    const nextIdx = Math.min(exhibitionChapters.length - 1, baseIdx + 1);
    let blend = 0;

    if (nextIdx > baseIdx && sectionEls[nextIdx]) {
      const nextRect = sectionEls[nextIdx].getBoundingClientRect();
      if (nextRect.top < startTop) {
        const raw = Math.min(
          1,
          Math.max(0, (startTop - nextRect.top) / (startTop - endTop))
        );
        blend = reducedMotion ? (raw >= 0.5 ? 1 : 0) : smoothstep(raw);
      }
    }

    lastFrameStateRef.current = { baseIdx, nextIdx, blend };

    // Ensure active, previous, and upcoming paintings are mounted/preloaded
    ensureMounted([baseIdx - 1, baseIdx, nextIdx, nextIdx + 1]);

    // Apply GPU-composited transforms & opacity directly
    applyLayerStyles(baseIdx, nextIdx, blend, reducedMotion);

    // Sync active chapter state only when the dominant chapter crosses midpoint
    const dominantIdx = blend >= 0.5 ? nextIdx : baseIdx;
    if (dominantIdx !== lastDominantRef.current) {
      lastDominantRef.current = dominantIdx;
      setActiveIndex(dominantIdx);
    }
  }, [applyLayerStyles, ensureMounted, setActiveIndex]);

  // Re-apply imperative styles immediately whenever mounted layers or error fallbacks update
  useLayoutEffect(() => {
    mountedIndices.forEach((idx) => {
      const img = layerRefs.current[idx]?.querySelector("img");
      if (img && img.complete && img.naturalWidth > 0) {
        loadedRef.current[idx] = true;
      }
    });
    const { baseIdx, nextIdx, blend } = lastFrameStateRef.current;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    applyLayerStyles(baseIdx, nextIdx, blend, reducedMotion);
  }, [mountedIndices, erroredIndices, applyLayerStyles]);

  useEffect(() => {
    const scheduleUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateSceneFromScroll);
    };

    // Preload Chapter 02 softly right after initial paint without blocking Chapter 01
    const preloadTimer = window.setTimeout(() => {
      ensureMounted([0, 1]);
      scheduleUpdate();
    }, 150);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    // Initial calculation in rAF
    scheduleUpdate();

    return () => {
      window.clearTimeout(preloadTimer);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [ensureMounted, updateSceneFromScroll]);

  const handleImageLoaded = useCallback(
    (idx: number) => {
      loadedRef.current[idx] = true;
      const { baseIdx, nextIdx, blend } = lastFrameStateRef.current;
      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      applyLayerStyles(baseIdx, nextIdx, blend, reducedMotion);
    },
    [applyLayerStyles]
  );

  const handleImageError = useCallback(
    (idx: number) => {
      loadedRef.current[idx] = true;
      setErroredIndices((prev) => ({ ...prev, [idx]: true }));
      const { baseIdx, nextIdx, blend } = lastFrameStateRef.current;
      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      applyLayerStyles(baseIdx, nextIdx, blend, reducedMotion);
    },
    [applyLayerStyles]
  );

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gallery-obsidian"
      aria-hidden="true"
    >
      {exhibitionChapters.map((chapter, idx) => {
        const isMounted = mountedIndices.includes(idx);
        if (!isMounted) return null;

        const hasError = Boolean(erroredIndices[idx]);

        // Keep React's style prop strictly static (never opacity/visibility/zIndex/transform)
        // so re-renders never overwrite imperative rAF crossfade styles.
        const posStyle = {
          "--obj-pos-desktop": chapter.painting.objectPosition,
          "--obj-pos-mobile": chapter.painting.mobileObjectPosition,
          backgroundColor: chapter.painting.fallbackCanvas,
          willChange: "opacity, transform",
        } as CSSProperties;

        return (
          <div
            key={chapter.id}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            style={posStyle}
            className={`absolute inset-0 overflow-hidden ${
              idx === 0 ? "opacity-100" : "opacity-0"
            }`}
          >
            {!hasError ? (
              <Image
                src={chapter.painting.src}
                alt={chapter.painting.alt}
                fill
                priority={idx === 0}
                loading={idx === 0 ? undefined : "eager"}
                sizes="100vw"
                quality={85}
                onLoad={() => handleImageLoaded(idx)}
                onError={() => handleImageError(idx)}
                className="object-cover gallery-painting-img select-none"
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${chapter.palette.backdropColor} 0%, #0e0d0b 100%)`,
                }}
              />
            )}

            {/* Painting-specific readability scrim that dissolves in lockstep with its canvas */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: chapter.palette.scrimGradient }}
            />

            {/* Subtle museum edge vignette unifying canvas edges */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 48%, transparent 55%, rgba(10, 9, 7, 0.52) 100%)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
