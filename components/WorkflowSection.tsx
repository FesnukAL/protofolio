"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

export function WorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".workflow-card", {
          y: 32,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });

        if (progressLineRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
                end: "bottom 60%",
                scrub: 0.35,
              },
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="cara-kerja"
      ref={sectionRef}
      className="border-b border-[#E2E2E0] bg-[#FFFFFF]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-12 relative">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-[#FF3B00]">03</span>
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111]">
                Pendekatan & Cara Kerja
              </h2>
              <p className="font-mono text-xs text-[#7A7A7A] mt-1">
                ALUR REKAYASA SISTEM DARI SKEMA DATA HINGGA IMPLEMENTASI
              </p>
            </div>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#595959]">
            ENGINEERING WORKFLOW
          </span>

          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E2E2E0]" />
          <div
            ref={progressLineRef}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF3B00]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E2E0]">
          {portfolioData.workflow.map((item) => (
            <div
              key={item.step}
              className="workflow-card group relative p-6 sm:p-7 border-r border-b border-[#E2E2E0] bg-[#FBFBFB] hover:bg-[#111111] transition-colors duration-300 flex flex-col justify-between min-h-[250px]"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-sm font-semibold text-[#FF3B00]">
                  /{item.step}
                </span>
                <span className="h-2 w-2 bg-[#111111]/20 group-hover:bg-[#FF3B00] transition-colors" />
              </div>

              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[#111111] group-hover:text-white transition-colors mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#595959] group-hover:text-white/75 transition-colors">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
