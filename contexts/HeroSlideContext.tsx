"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type HeroSlideContextType = {
  currentSlide: number;
  setCurrentSlide: (index: number) => void;
};

const HeroSlideContext = createContext<HeroSlideContextType | null>(null);

export function HeroSlideProvider({ children }: { children: ReactNode }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  return (
    <HeroSlideContext.Provider value={{ currentSlide, setCurrentSlide }}>
      {children}
    </HeroSlideContext.Provider>
  );
}

export function useHeroSlide() {
  const ctx = useContext(HeroSlideContext);
  if (!ctx) throw new Error("useHeroSlide must be used within HeroSlideProvider");
  return ctx;
}

export const SLIDE_NAMES = [
  "234 Airport Residential Apartments",
  "Residential Apartments, Cantoments",
  "Peduase City Apartments",
];

export const PAIN_POINTS = [
  "In an industry driven by speed and surface-level appeal, permanence is increasingly rare. Structures are delivered quickly, but few are designed to endure.",
  "Compromise is standard. Materials are specified for cost, not for the decades they must perform. The result is familiar: premature decay, not legacy.",
  "Many developments are designed for the market cycle, not for the people who will live in them. Intent is absent. Long-term value is an afterthought.",
];
