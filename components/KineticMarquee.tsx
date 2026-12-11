"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const MARQUEE_ITEMS = [
  "OPEN FOR INTERNSHIP / MAGANG",
  "LARAVEL 12 & LIVEWIRE",
  "RELATIONAL DATABASE MYSQL",
  "MVC ARCHITECTURE",
  "SYSTEM INFORMATION",
  "IT LAB ASSISTANT",
];

export function KineticMarquee() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!trackRef.current || !wrapRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current!;
      const wrap = wrapRef.current!;

      const tween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: "none",
      });

      const skewSetter = gsap.quickTo(track, "skewX", {
        duration: 0.35,
        ease: "power3.out",
      });
      const scaleSetter = gsap.quickTo(tween, "timeScale", {
        duration: 0.35,
        ease: "power2.out",
      });

      let resetTimer: ReturnType<typeof setTimeout> | null = null;
      let isHovered = false;

      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          if (isHovered) return;
          const velocity = self.getVelocity();
          const clampedSkew = gsap.utils.clamp(-5, 5, velocity / 400);
          const boost = gsap.utils.clamp(1, 3.2, 1 + Math.abs(velocity) / 800);

          skewSetter(clampedSkew);
          scaleSetter(boost);

          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            if (!isHovered) {
              skewSetter(0);
              scaleSetter(1);
            }
          }, 140);
        },
      });

      const onEnter = () => {
        isHovered = true;
        skewSetter(0);
        scaleSetter(0.2);
      };
      const onLeave = () => {
        isHovered = false;
        scaleSetter(1);
      };

      wrap.addEventListener("mouseenter", onEnter);
      wrap.addEventListener("mouseleave", onLeave);

      return () => {
        if (resetTimer) clearTimeout(resetTimer);
        st.kill();
        wrap.removeEventListener("mouseenter", onEnter);
        wrap.removeEventListener("mouseleave", onLeave);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-label="Keahlian utama"
      className="border-b border-[#E2E2E0] bg-[#111111] text-[#FBFBFB] py-3.5 overflow-hidden select-none"
    >
      <div ref={trackRef} className="flex w-max items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? "true" : undefined}
            className="flex items-center shrink-0"
          >
            {MARQUEE_ITEMS.map((text, idx) => (
              <div
                key={`${dup}-${idx}`}
                className="flex items-center gap-6 px-4 font-mono text-xs sm:text-[13px] uppercase tracking-[0.14em]"
              >
                <span>{text}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 bg-[#FF3B00]"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
