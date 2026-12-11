"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const magneticBtnRef = useRef<HTMLAnchorElement>(null);
  const magneticSecondaryRef = useRef<HTMLAnchorElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const portraitInnerRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-line", {
        yPercent: 115,
        rotate: 1.5,
        duration: 1.0,
        stagger: 0.1,
        clearProps: "transform",
      })
        .from(
          ".hero-portrait-mask",
          {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.05,
            ease: "expo.out",
            clearProps: "clipPath",
          },
          "-=0.8"
        )
        .from(
          ".hero-fade",
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.65"
        )
        .from(
          ".hero-rule",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.85,
            ease: "power3.inOut",
            clearProps: "transform",
          },
          "-=0.6"
        );

      if (portraitInnerRef.current && containerRef.current) {
        gsap.to(portraitInnerRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const isFinePointer = window.matchMedia("(pointer: fine)").matches;
      if (!isFinePointer) return;

      const attachMagnetic = (el: HTMLElement | null, strength = 0.25) => {
        if (!el) return () => {};
        const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

        const onMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          xTo(relX * strength);
          yTo(relY * strength);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        return () => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        };
      };

      const cleanBtn1 = attachMagnetic(magneticBtnRef.current, 0.28);
      const cleanBtn2 = attachMagnetic(magneticSecondaryRef.current, 0.22);

      const card = portraitCardRef.current;
      let cleanCard = () => {};
      if (card) {
        gsap.set(card, { transformPerspective: 900 });
        const rotX = gsap.quickTo(card, "rotationX", {
          duration: 0.45,
          ease: "power3.out",
        });
        const rotY = gsap.quickTo(card, "rotationY", {
          duration: 0.45,
          ease: "power3.out",
        });

        const onCardMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          rotY(nx * 10);
          rotX(-ny * 10);
        };

        const onCardLeave = () => {
          rotX(0);
          rotY(0);
        };

        card.addEventListener("mousemove", onCardMove);
        card.addEventListener("mouseleave", onCardLeave);
        cleanCard = () => {
          card.removeEventListener("mousemove", onCardMove);
          card.removeEventListener("mouseleave", onCardLeave);
        };
      }

      return () => {
        cleanBtn1();
        cleanBtn2();
        cleanCard();
      };
    });

    return () => mm.revert();
  }, []);

  const { profile } = portfolioData;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const resolvedPhotoSrc = profile.photoUrl.startsWith("http")
    ? profile.photoUrl
    : `${basePath}${profile.photoUrl}`;
  const trimmedCvUrl = profile.cvUrl?.trim() || "";
  const resolvedCvHref = trimmedCvUrl
    ? trimmedCvUrl.startsWith("http")
      ? trimmedCvUrl
      : `${basePath}${trimmedCvUrl}`
    : "";

  return (
    <section
      id="top"
      ref={containerRef}
      className="border-b border-[#E2E2E0] bg-[#FBFBFB] relative overflow-hidden"
    >
      {/* Subtle Architectural Background Vertical Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-4 lg:grid-cols-12 opacity-40"
      >
        <div className="border-l border-[#E2E2E0]/60 h-full" />
        <div className="hidden lg:block lg:col-span-3 border-l border-[#E2E2E0]/40 h-full" />
        <div className="hidden lg:block lg:col-span-4 border-l border-[#E2E2E0]/40 h-full" />
        <div className="col-span-3 lg:col-span-4 border-l border-r border-[#E2E2E0]/60 h-full" />
      </div>

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-12 sm:pb-16">
        {/* Top Meta Strip */}
        <div className="hero-fade flex flex-wrap items-center justify-between gap-4 pb-8 sm:pb-10 font-mono text-xs uppercase tracking-wider text-[#595959]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 bg-[#FF3B00]" />
            <span className="text-[#111111] font-medium">{profile.role}</span>
          </div>
          <div className="flex items-center gap-6">
            <span>{profile.location}</span>
            <span className="hidden md:inline text-[#111111]">
              {profile.coordinates}
            </span>
          </div>
        </div>

        {/* Main 12-Column Swiss Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left 8 Cols: Display Headline + Subheadline + CTAs */}
          <div className="lg:col-span-8 space-y-8">
            <h1 className="text-[clamp(2.6rem,6.5vw,5.75rem)] font-semibold tracking-[-0.04em] leading-[0.96] text-[#111111]">
              {profile.headline.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1.5">
                  <span className="hero-line block will-change-transform">
                    {i === profile.headline.length - 1 ? (
                      <>
                        {line.replace(".", "")}
                        <span className="text-[#FF3B00]">.</span>
                      </>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ))}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end pt-2">
              <p className="hero-fade sm:col-span-7 text-base sm:text-[17px] leading-relaxed text-[#404040]">
                {profile.subheadline}
              </p>

              <div className="hero-fade sm:col-span-5 flex flex-wrap items-center gap-3">
                <a
                  ref={magneticBtnRef}
                  href="#proyek"
                  data-cursor="LIHAT"
                  className="inline-flex items-center gap-3 bg-[#111111] text-white px-6 py-3.5 text-sm font-medium tracking-tight hover:bg-[#FF3B00] transition-colors"
                >
                  <span>Lihat Proyek</span>
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="square" />
                  </svg>
                </a>

                {resolvedCvHref ? (
                  <a
                    ref={magneticSecondaryRef}
                    href={resolvedCvHref}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="UNDUH CV"
                    className="inline-flex items-center gap-2 border border-[#111111] bg-white px-5 py-3.5 text-sm font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                  >
                    <span>Unduh CV</span>
                    <span className="font-mono text-xs">↗</span>
                  </a>
                ) : (
                  <a
                    ref={magneticSecondaryRef}
                    href="#kontak"
                    data-cursor="MAGANG"
                    className="inline-flex items-center gap-2 border border-[#111111] bg-white px-5 py-3.5 text-sm font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                  >
                    <span>Info Magang</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Editorial Swiss Portrait Frame */}
          <div className="lg:col-span-4">
            <div
              ref={portraitCardRef}
              data-cursor="PROFIL"
              className="hero-portrait-mask group relative border border-[#111111] bg-white p-3 shadow-[8px_8px_0px_0px_rgba(17,17,17,0.08)] hover:shadow-[10px_10px_0px_0px_rgba(255,59,0,0.85)] transition-shadow duration-300"
            >
              {/* Registration Crosshairs */}
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#7A7A7A] pb-2 border-b border-[#E2E2E0]">
                <span>FIG. 01 — PORTRAIT</span>
                <span className="text-[#FF3B00] font-semibold">● AKTIF</span>
              </div>

              {/* Photo / Fallback Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F3F3F1] mt-2.5 border border-[#E2E2E0]">
                <div
                  ref={portraitInnerRef}
                  className="absolute inset-[-6%] flex items-center justify-center"
                >
                  {!imgError ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={resolvedPhotoSrc}
                      alt={`Foto ${profile.name}`}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top grayscale contrast-105 group-hover:grayscale-0 group-hover:saturate-90 group-hover:scale-105 transition-all duration-500"
                    />
                  ) : (
                    /* Clean Light Swiss Architectural Portrait Placeholder */
                    <div className="relative h-full w-full bg-[#F7F7F5] text-[#111111] p-6 flex flex-col justify-between select-none swiss-pattern-grid">
                      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-widest text-[#7A7A7A]">
                        <span>+</span>
                        <span>PORTRAIT SLOT</span>
                        <span>+</span>
                      </div>

                      <div className="relative z-10 my-auto flex flex-col items-center text-center">
                        <div className="relative h-28 w-28 bg-white border border-[#111111] flex items-center justify-center mb-4 group-hover:border-[#FF3B00] transition-colors shadow-[4px_4px_0px_0px_rgba(17,17,17,0.1)]">
                          <span className="font-sans text-4xl font-bold tracking-tighter text-[#111111]">
                            {profile.shortName}
                          </span>
                          <span className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 bg-[#FF3B00]" />
                        </div>
                        <p className="font-mono text-[11px] uppercase tracking-widest font-semibold text-[#111111]">
                          {profile.name}
                        </p>
                        <p className="font-mono text-[10px] text-[#595959] mt-1.5 max-w-[210px] bg-white/90 px-2 py-1 border border-[#E2E2E0]">
                          Taruh fotomu di{" "}
                          <span className="text-[#FF3B00] font-semibold">
                            public{profile.photoUrl}
                          </span>
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-widest text-[#7A7A7A]">
                        <span>+</span>
                        <span>{profile.coordinates}</span>
                        <span>+</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Floating Nameplate inside Portrait */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm border border-[#111111] px-3 py-2 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-xs text-[#111111] leading-tight">
                      {profile.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#595959] mt-0.5">
                      {profile.photoCaption}
                    </p>
                  </div>
                  <span className="h-2.5 w-2.5 bg-[#FF3B00] shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Rule + Index Facts */}
        <div className="hero-rule mt-12 sm:mt-16 h-px w-full bg-[#111111]/20" />

        <div className="hero-fade grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 text-xs">
          <div>
            <p className="font-mono uppercase tracking-wider text-[#7A7A7A] mb-1">
              Status Saat Ini
            </p>
            <p className="text-[#111111] font-semibold flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#FF3B00]" />
              <span>{profile.availability}</span>
            </p>
          </div>
          <div>
            <p className="font-mono uppercase tracking-wider text-[#7A7A7A] mb-1">
              Pendidikan
            </p>
            <p className="text-[#111111] font-medium">{profile.education}</p>
          </div>
          <div>
            <p className="font-mono uppercase tracking-wider text-[#7A7A7A] mb-1">
              Bidang Utama
            </p>
            <p className="text-[#111111] font-medium">{profile.focus}</p>
          </div>
          <div className="lg:text-right">
            <p className="font-mono uppercase tracking-wider text-[#7A7A7A] mb-1">
              Eksplorasi
            </p>
            <a
              href="#biodata"
              className="inline-flex items-center gap-1.5 text-[#111111] font-medium hover:text-[#FF3B00] transition-colors"
            >
              <span>Gulir ke Biodata</span>
              <span className="font-mono">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
