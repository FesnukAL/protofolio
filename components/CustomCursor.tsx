"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReduced || !cursorRef.current) return;

    const el = cursorRef.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

    let visible = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to(el, { opacity: 1, duration: 0.2 });
      }
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTrigger = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = cursorTrigger?.getAttribute("data-cursor") || "";
      setLabel((prev) => (prev !== nextLabel ? nextLabel : prev));
    };

    const onMouseLeaveWindow = () => {
      visible = false;
      gsap.to(el, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeaveWindow);
    };
  }, []);

  const isExpanded = Boolean(label);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] opacity-0 pointer-events-none hidden md:flex items-center justify-center"
    >
      <div
        className={`transition-all duration-200 ease-out flex items-center justify-center font-mono text-[10px] uppercase tracking-widest ${
          isExpanded
            ? "px-3 py-1.5 bg-[#FF3B00] text-white shadow-sm scale-100"
            : "h-2.5 w-2.5 bg-[#FF3B00] text-transparent scale-100"
        }`}
      >
        {isExpanded ? label : null}
      </div>
    </div>
  );
}
