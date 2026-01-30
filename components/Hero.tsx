"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useHeroSlide, PAIN_POINTS, SLIDE_NAMES } from "@/contexts/HeroSlideContext";

const HERO_IMAGES = [
  { src: "/pexelImage1.webp", alt: "234 Airport Residential Apartments" },
  { src: "/pexelImage2.webp", alt: "Residential Apartments, Cantoments" },
  { src: "/pexelImage3.webp", alt: "Peduase City Apartments" },
];

const SLIDE_DURATION_MS = 7000;
const TRANSITION_MS = 1400;

export default function Hero() {
  const { setCurrentSlide, currentSlide } = useHeroSlide();
  const [slide, setSlide] = useState(0);
  const slideRef = useRef(0);
  slideRef.current = slide;

  useEffect(() => {
    const t = setInterval(() => {
      const next = (slideRef.current + 1) % HERO_IMAGES.length;
      setSlide(next);
      setCurrentSlide(next);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(t);
  }, [setCurrentSlide]);

  return (
    <section className="relative min-h-screen flex items-center pt-24 px-4 md:px-20 overflow-hidden">
      {/* Slider */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              opacity: slide === i ? 1 : 0,
              transitionDuration: `${TRANSITION_MS}ms`,
            }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              priority={i === 0}
              sizes="100vw"
            />
          </div>
        ))}
        {/* Deeper coffee brown gradient overlay */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(to right, rgba(43,31,24,0.75) 0%, rgba(43,31,24,0.45) 40%, rgba(43,31,24,0.25) 65%, rgba(43,31,24,0.55) 100%)",
          }}
        />
      </div>

      {/* Content: left block + project name on extreme right */}
      <div className="relative z-10 w-full flex items-center justify-between gap-8 min-h-[calc(100vh-6rem)]">
        <div className="max-w-[800px] flex flex-col gap-8">
          <h1 className="serif-heading text-white text-5xl md:text-7xl font-light leading-[1.1] tracking-tight">
            Built for <br />
            <span className="italic">Long-Term</span> Value
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-light max-w-lg leading-relaxed">
            A private real estate development firm focused on architectural
            authority and structural permanence.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="#contact"
              className="flex min-w-[180px] w-fit cursor-pointer items-center justify-center h-14 px-8 bg-white text-primary text-base font-bold transition-transform active:scale-95"
              style={{ borderRadius: "60px" }}
            >
              Request Access
            </a>
          </div>
        </div>
        
        {/* Apartment name + pain point on the right */}
        <div className="hidden lg:flex flex-col items-end shrink-0 max-w-[320px] text-right gap-4">
          <p className="serif-heading text-white text-xl md:text-2xl font-light tracking-wide uppercase">
            {SLIDE_NAMES[currentSlide]}
          </p>
          <p className="text-white/70 text-sm leading-relaxed">
            {PAIN_POINTS[currentSlide]}
          </p>
        </div>
      </div>

      {/* Mobile: apartment name + pain point at bottom */}
      <div className="lg:hidden absolute bottom-8 left-6 right-6 md:left-20 md:right-20 z-10 flex flex-col gap-3">
        <p className="serif-heading text-white text-lg font-light tracking-wide uppercase">
          {SLIDE_NAMES[currentSlide]}
        </p>
        <p className="text-white/70 text-xs leading-relaxed">
          {PAIN_POINTS[currentSlide]}
        </p>
      </div>
    </section>
  );
}
