"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".about-header-line", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
          },
        });

        gsap.from(".about-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        });

        const counters = gsap.utils.toArray<HTMLElement>(".stat-number");
        counters.forEach((el) => {
          const target = Number(el.dataset.target || "0");
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = String(Math.round(obj.val)).padStart(
                target < 10 ? 2 : 0,
                "0"
              );
            },
          });
        });

        if (timelineLineRef.current) {
          gsap.fromTo(
            timelineLineRef.current,
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".exp-list",
                start: "top 78%",
                end: "bottom 65%",
                scrub: 0.3,
              },
            }
          );
        }

        gsap.from(".exp-row", {
          x: -18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".exp-list",
            start: "top 84%",
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const { profile, stats, experiences, skills } = portfolioData;

  const bioSpecs = [
    { label: "Nama", value: profile.name },
    { label: "Peran", value: profile.role },
    { label: "Pendidikan", value: profile.education },
    { label: "Domisili", value: profile.location },
    { label: "Fokus", value: profile.focus },
    { label: "Status", value: profile.availability },
  ];

  return (
    <section
      id="biodata"
      ref={sectionRef}
      className="border-b border-[#E2E2E0] bg-[#FFFFFF]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        {/* Section Header */}
        <div className="pb-4 mb-12 sm:mb-14 relative">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-[#FF3B00]">01</span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111]">
                Biodata & Latar Belakang
              </h2>
            </div>
            <span className="hidden sm:inline font-mono text-xs uppercase tracking-wider text-[#7A7A7A]">
              SPECIFICATION SHEET
            </span>
          </div>
          <div className="about-header-line absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111]" />
        </div>

        {/* Animated Swiss Stats Row */}
        <div className="about-reveal grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E2E0] mb-14 sm:mb-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group p-5 sm:p-6 border-r border-b border-[#E2E2E0] bg-[#FBFBFB] hover:bg-[#111111] hover:text-white transition-colors duration-300"
            >
              <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tighter text-[#111111] group-hover:text-white transition-colors">
                <span className="stat-number" data-target={stat.value}>
                  {String(stat.value).padStart(stat.value < 10 ? 2 : 0, "0")}
                </span>
                <span className="text-[#FF3B00]">{stat.suffix}</span>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#595959] group-hover:text-white/75 mt-2 transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* 12-Col Swiss Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left 5 cols: Biodata Spec Table + Internship Target */}
          <div className="lg:col-span-5 about-reveal space-y-6 lg:sticky lg:top-24 self-start">
            <div className="border border-[#E2E2E0] bg-[#FBFBFB]">
              <div className="px-5 py-3.5 border-b border-[#E2E2E0] flex items-center justify-between bg-[#111111] text-white">
                <span className="font-mono text-[11px] uppercase tracking-wider">
                  Identitas & Biodata
                </span>
                <span className="inline-block h-2 w-2 bg-[#FF3B00]" />
              </div>

              <dl className="divide-y divide-[#E2E2E0] text-sm">
                {bioSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-12 px-5 py-3.5 gap-3 hover:bg-white transition-colors"
                  >
                    <dt className="col-span-4 font-mono text-xs uppercase tracking-wider text-[#7A7A7A] pt-0.5">
                      {spec.label}
                    </dt>
                    <dd className="col-span-8 text-[#111111] font-medium">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Internship Target Box */}
            <div className="border border-[#111111] bg-white p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#FF3B00] font-semibold">
                  ● Bidikan Posisi Magang
                </span>
                <span className="font-mono text-[10px] text-[#7A7A7A]">
                  PKL / INTERNSHIP
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.internshipRoles.map((role) => (
                  <span
                    key={role}
                    className="font-mono text-xs px-2.5 py-1 bg-[#FBFBFB] border border-[#E2E2E0] text-[#111111]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right 7 cols: Bio Narrative + Scrubbed Experience Timeline + Interactive Skills */}
          <div className="lg:col-span-7 space-y-14">
            {/* Bio paragraphs */}
            <div className="about-reveal space-y-5">
              <p className="text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-snug text-[#111111]">
                {profile.bioParagraphs[0]}
              </p>
              {profile.bioParagraphs.slice(1).map((para, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#4A4A4A]"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Experience / Timeline with Scrubbed Progress Line */}
            <div className="exp-list">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#7A7A7A] pb-3 border-b border-[#E2E2E0]">
                Pengalaman Kerja & Magang
              </h3>

              <div className="relative pl-6 sm:pl-8 mt-4">
                <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#E2E2E0]" />
                <div
                  ref={timelineLineRef}
                  className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#FF3B00]"
                />

                <div className="divide-y divide-[#E2E2E0]">
                  {experiences.map((exp, idx) => (
                    <div
                      key={idx}
                      className="exp-row group relative py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 hover:translate-x-1 transition-transform"
                    >
                      <span className="absolute -left-[29px] sm:-left-[37px] top-7 h-2.5 w-2.5 border-2 border-[#111111] bg-white group-hover:border-[#FF3B00] group-hover:bg-[#FF3B00] transition-colors" />

                      <div className="sm:col-span-4 font-mono text-xs text-[#7A7A7A] group-hover:text-[#FF3B00] transition-colors pt-1">
                        {exp.period}
                      </div>
                      <div className="sm:col-span-8">
                        <p className="text-base font-semibold text-[#111111]">
                          {exp.role}{" "}
                          <span className="font-normal text-[#595959]">
                            — {exp.organization}
                          </span>
                        </p>
                        <p className="text-sm leading-relaxed text-[#595959] mt-1.5">
                          {exp.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Technical Stack Matrix */}
            <div className="about-reveal">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#7A7A7A] pb-3 border-b border-[#E2E2E0] mb-5">
                Kemampuan Teknis & Perangkat
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#E2E2E0]">
                {skills.map((group) => (
                  <div
                    key={group.category}
                    className="p-5 border-r border-b border-[#E2E2E0] bg-[#FBFBFB] hover:bg-white transition-colors"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF3B00] font-medium mb-3.5">
                      {group.category}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center px-2.5 py-1 text-xs font-medium bg-white border border-[#E2E2E0] text-[#111111] hover:bg-[#111111] hover:border-[#111111] hover:text-white transition-colors cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
