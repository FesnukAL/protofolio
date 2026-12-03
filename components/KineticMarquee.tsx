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
    if (!trackRef.current) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 22,
        ease: "none",
      });

      const skewSetter = gsap.quickTo(trackRef.current, "skewX", {
        duration: 0.3,
        ease: "power3.out",
      });

      ScrollTrigger.create({
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const clampedSkew = gsap.utils.clamp(-6, 6, velocity / 350);
          const boost = gsap.utils.clamp(1, 3.8, 1 + Math.abs(velocity) / 700);

          skewSetter(clampedSkew);
          gsap.to(tween, {
            timeScale: boost,
            duration: 0.2,
            overwrite: true,
            onComplete: () => {
              gsap.to(tween, { timeScale: 1, duration: 0.8, ease: "power2.out" });
              skewSetter(0);
            },
          });
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="border-b border-[#E2E2E0] bg-[#111111] text-[#FBFBFB] py-3.5 overflow-hidden select-none"
    >
      <div ref={trackRef} className="flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((text, idx) => (
              <div
                key={`${dup}-${idx}`}
                className="flex items-center gap-6 px-4 font-mono text-xs sm:text-[13px] uppercase tracking-[0.14em]"
              >
                <span>{text}</span>
                <span className="inline-block h-2 w-2 bg-[#FF3B00]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
