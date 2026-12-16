"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from "react";
import { exhibitionChapters, ExhibitionChapter } from "@/data/exhibition";

interface ExhibitionStateValue {
  activeIndex: number;
  activeChapter: ExhibitionChapter;
}

interface ExhibitionActionsValue {
  setActiveIndex: (index: number) => void;
  scrollToChapter: (sectionId: string) => void;
}

const ExhibitionStateContext = createContext<ExhibitionStateValue>({
  activeIndex: 0,
  activeChapter: exhibitionChapters[0],
});

const ExhibitionActionsContext = createContext<ExhibitionActionsValue>({
  setActiveIndex: () => {},
  scrollToChapter: () => {},
});

export function ExhibitionProvider({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToChapter = useCallback((sectionId: string) => {
    const cleanId = sectionId.replace(/^#/, "");
    const targetEl = document.getElementById(cleanId);
    if (!targetEl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    targetEl.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const stateValue = useMemo<ExhibitionStateValue>(
    () => ({
      activeIndex,
      activeChapter: exhibitionChapters[activeIndex] ?? exhibitionChapters[0],
    }),
    [activeIndex]
  );

  const actionsValue = useMemo<ExhibitionActionsValue>(
    () => ({
      setActiveIndex,
      scrollToChapter,
    }),
    [scrollToChapter]
  );

  return (
    <ExhibitionActionsContext.Provider value={actionsValue}>
      <ExhibitionStateContext.Provider value={stateValue}>
        {children}
      </ExhibitionStateContext.Provider>
    </ExhibitionActionsContext.Provider>
  );
}

export function useExhibition() {
  const state = useContext(ExhibitionStateContext);
  const actions = useContext(ExhibitionActionsContext);
  return { ...state, ...actions };
}

export function useExhibitionActions() {
  return useContext(ExhibitionActionsContext);
}
