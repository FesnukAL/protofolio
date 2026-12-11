"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

function getPatternClass(pattern: ProjectItem["pattern"]) {
  switch (pattern) {
    case "grid":
      return "swiss-pattern-grid";
    case "diagonal":
      return "swiss-pattern-diagonal";
    case "bars":
      return "swiss-pattern-bars";
    case "dots":
      return "swiss-pattern-dots";
  }
}

function resolveAssetUrl(url?: string) {
  const trimmed = url?.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http")) return trimmed;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}${trimmed}`;
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const previewBlockRef = useRef<HTMLDivElement>(null);
  const drawerBackdropRef = useRef<HTMLDivElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const hasMountedFilterRef = useRef(false);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(portfolioData.projects.map((p) => p.category))
    );
    return ["Semua", ...unique];
  }, []);

  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [hoveredProject, setHoveredProject] = useState<ProjectItem>(
    portfolioData.projects[0]
  );
  const [selectedProject, setSelectedProject] =
    useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Semua") return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activePreview =
    filteredProjects.find((p) => p.id === hoveredProject.id) ??
    filteredProjects[0] ??
    portfolioData.projects[0];

  const openProjectDrawer = useCallback((project: ProjectItem) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedProject(project);
  }, []);

  const restoreFocus = useCallback(() => {
    const el = lastFocusedRef.current;
    if (el && typeof el.focus === "function") {
      el.focus();
    }
    lastFocusedRef.current = null;
  }, []);

  const closeDrawer = useCallback(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      !prefersReduced &&
      drawerBackdropRef.current &&
      drawerPanelRef.current
    ) {
      gsap.to(drawerBackdropRef.current, { opacity: 0, duration: 0.2 });
      gsap.to(drawerPanelRef.current, {
        xPercent: 100,
        duration: 0.28,
        ease: "power3.in",
        onComplete: () => {
          setSelectedProject(null);
          restoreFocus();
        },
      });
    } else {
      setSelectedProject(null);
      restoreFocus();
    }
  }, [restoreFocus]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".projects-header-line", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
          },
        });

        gsap.from(".project-row", {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!hasMountedFilterRef.current) {
      hasMountedFilterRef.current = true;
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".project-row", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (previewCardRef.current) {
        gsap.fromTo(
          previewCardRef.current,
          { y: 10, opacity: 0.6 },
          {
            y: 0,
            opacity: 1,
            duration: 0.32,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }
      if (previewBlockRef.current) {
        gsap.fromTo(
          previewBlockRef.current,
          { scale: 0.65, rotation: -10 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.42,
            ease: "back.out(1.8)",
            clearProps: "transform",
          }
        );
      }
    });

    return () => ctx.revert();
  }, [activePreview.id]);

  useEffect(() => {
    if (!selectedProject) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer();
        return;
      }

      if (e.key === "Tab" && drawerPanelRef.current) {
        const focusable = drawerPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (
        !prefersReduced &&
        drawerBackdropRef.current &&
        drawerPanelRef.current
      ) {
        gsap.fromTo(
          drawerBackdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: "power2.out" }
        );
        gsap.fromTo(
          drawerPanelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.42, ease: "power4.out" }
        );
        gsap.from(drawerPanelRef.current.querySelectorAll(".drawer-item"), {
          y: 18,
          opacity: 0,
          duration: 0.42,
          stagger: 0.06,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
    });

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, closeDrawer]);

  const activePreviewImage = resolveAssetUrl(activePreview.imageUrl);
  const selectedProjectImage = resolveAssetUrl(selectedProject?.imageUrl);
  const selectedLiveUrl = selectedProject?.liveUrl?.trim() || "";
  const selectedRepoUrl = selectedProject?.repoUrl?.trim() || "";
  const githubProfileHref =
    portfolioData.profile.socials.find((s) =>
      s.label.toLowerCase().includes("github")
    )?.href || "https://github.com/FesnukAL";

  return (
    <section
      id="proyek"
      ref={sectionRef}
      className="border-b border-[#E2E2E0] bg-[#FBFBFB]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-5 mb-12">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-[#FF3B00]">02</span>
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111]">
                Proyek & Sistem Terbangun
              </h2>
              <p className="lg:hidden text-xs font-mono text-[#7A7A7A] mt-1">
                KETUK PROYEK UNTUK DETAIL ARSITEKTUR
              </p>
              <p className="hidden lg:block text-xs font-mono text-[#7A7A7A] mt-1">
                ARAHKAN KURSOR UNTUK PRATINJAU • KLIK UNTUK DETAIL ARSITEKTUR
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls="projects-tabpanel"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 font-mono text-xs transition-colors border ${
                    isActive
                      ? "bg-[#111111] text-white border-[#111111]"
                      : "bg-white text-[#595959] border-[#E2E2E0] hover:border-[#111111] hover:text-[#111111]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="projects-header-line absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111]" />
        </div>

        <div
          id="projects-tabpanel"
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-7 divide-y divide-[#E2E2E0] border-t border-b border-[#E2E2E0]">
            {filteredProjects.map((project) => {
              const isHighlighted = activePreview.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  data-cursor="DETAIL"
                  onMouseEnter={() => setHoveredProject(project)}
                  onFocus={() => setHoveredProject(project)}
                  onClick={() => openProjectDrawer(project)}
                  className={`project-row relative group w-full text-left py-6 px-4 sm:px-5 transition-colors flex flex-col gap-3 overflow-hidden ${
                    isHighlighted ? "bg-white" : "hover:bg-white"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#FF3B00] origin-top transition-transform duration-300 ${
                      isHighlighted
                        ? "scale-y-100"
                        : "scale-y-0 group-hover:scale-y-100"
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs transition-colors ${
                          isHighlighted
                            ? "text-[#FF3B00] font-semibold"
                            : "text-[#8A8A8A] group-hover:text-[#FF3B00]"
                        }`}
                      >
                        {project.index}
                      </span>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111111] group-hover:translate-x-1.5 transition-transform duration-300">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#595959] mt-1.5 max-w-xl leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 pt-1">
                      <span className="hidden sm:inline font-mono text-xs text-[#7A7A7A]">
                        {project.year}
                      </span>
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center border transition-all duration-300 ${
                          isHighlighted
                            ? "bg-[#FF3B00] border-[#FF3B00] text-white"
                            : "border-[#E2E2E0] text-[#111111] group-hover:bg-[#FF3B00] group-hover:border-[#FF3B00] group-hover:text-white"
                        }`}
                      >
                        <svg
                          className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        >
                          <path d="M4 12L12 4M6 4h6v6" strokeLinecap="square" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  <div className="pl-8 sm:pl-10 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-[#7A7A7A]">
                    <span className="text-[#111111] font-medium uppercase bg-[#FBFBFB] border border-[#E2E2E0] px-2 py-0.5">
                      {project.category}
                    </span>
                    <span>{project.stack.join(" · ")}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:block lg:col-span-5 sticky top-24">
            <div
              ref={previewCardRef}
              role="button"
              tabIndex={0}
              aria-label={`Buka detail studi kasus ${activePreview.title}`}
              onClick={() => openProjectDrawer(activePreview)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openProjectDrawer(activePreview);
                }
              }}
              data-cursor="BUKA"
              className="cursor-pointer border border-[#111111] bg-white overflow-hidden shadow-[8px_8px_0px_0px_rgba(17,17,17,0.07)] hover:shadow-[10px_10px_0px_0px_rgba(255,59,0,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B00] transition-shadow duration-300"
            >
              <div
                className={`relative h-64 p-6 flex flex-col justify-between border-b border-[#E2E2E0] overflow-hidden ${getPatternClass(
                  activePreview.pattern
                )}`}
              >
                {activePreviewImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activePreviewImage}
                    alt={`Pratinjau ${activePreview.title}`}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between font-mono text-xs">
                  <span className="bg-[#111111] text-white px-2.5 py-1">
                    SYS—{activePreview.index}
                  </span>
                  <span className="bg-white border border-[#E2E2E0] px-2.5 py-1 text-[#111111]">
                    {activePreview.year}
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div className="bg-white/95 backdrop-blur-sm border border-[#E2E2E0] p-3.5 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF3B00] mb-1">
                      {activePreview.role}
                    </p>
                    <p className="text-xl font-semibold tracking-[-0.02em] text-[#111111] leading-snug">
                      {activePreview.title}
                    </p>
                  </div>
                  <div
                    ref={previewBlockRef}
                    className="h-14 w-14 shrink-0 border border-[#111111]"
                    style={{ backgroundColor: activePreview.accentTone }}
                  />
                </div>
              </div>

              <div className="p-6 space-y-5">
                <p className="text-sm leading-relaxed text-[#404040]">
                  {activePreview.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activePreview.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 bg-[#FBFBFB] border border-[#E2E2E0] text-[#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E2E2E0]">
                  <span className="font-mono text-xs text-[#7A7A7A]">
                    {activePreview.highlights.length} poin fitur utama
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#FF3B00] font-semibold">
                    Baca Studi Kasus →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          <div
            ref={drawerBackdropRef}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#111111]/50 backdrop-blur-[2px]"
          />

          <div
            ref={drawerPanelRef}
            className="relative z-10 w-full max-w-xl bg-white h-full overflow-y-auto border-l border-[#111111] flex flex-col justify-between"
          >
            <div>
              <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#E2E2E0] px-6 sm:px-8 h-16 flex items-center justify-between">
                <span className="font-mono text-xs text-[#FF3B00] font-semibold">
                  PROYEK {selectedProject.index} / {selectedProject.year}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeDrawer}
                  className="font-mono text-xs uppercase tracking-wider px-3 py-1.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  Tutup [ESC]
                </button>
              </div>

              <div
                className={`drawer-item relative h-44 px-6 sm:px-8 py-6 border-b border-[#E2E2E0] flex items-end justify-between overflow-hidden ${getPatternClass(
                  selectedProject.pattern
                )}`}
              >
                {selectedProjectImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedProjectImage}
                    alt={`Screenshot ${selectedProject.title}`}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                )}
                <div className="relative z-10 bg-white/95 border border-[#E2E2E0] px-4 py-3">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[#FF3B00] mb-1">
                    {selectedProject.category}
                  </span>
                  <h3
                    id="drawer-title"
                    className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <div
                  className="relative z-10 h-10 w-10 shrink-0 border border-[#111111]"
                  style={{ backgroundColor: selectedProject.accentTone }}
                />
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                <div className="drawer-item grid grid-cols-2 gap-4 pb-6 border-b border-[#E2E2E0] text-sm">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A7A7A] mb-1">
                      Peran
                    </p>
                    <p className="font-medium text-[#111111]">
                      {selectedProject.role}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A7A7A] mb-1">
                      Tahun Pengerjaan
                    </p>
                    <p className="font-medium font-mono text-[#111111]">
                      {selectedProject.year}
                    </p>
                  </div>
                </div>

                <div className="drawer-item">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#7A7A7A] mb-2.5">
                    Deskripsi & Konteks Sistem
                  </h4>
                  <p className="text-base leading-relaxed text-[#333333]">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="drawer-item">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#7A7A7A] mb-3">
                    Implementasi & Fitur Utama
                  </h4>
                  <ul className="space-y-3">
                    {selectedProject.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#333333] p-3 bg-[#FBFBFB] border border-[#E2E2E0]"
                      >
                        <span className="font-mono text-xs text-[#FF3B00] font-semibold pt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="drawer-item">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#7A7A7A] mb-3">
                    Stack Teknologi
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-3 py-1.5 bg-[#111111] text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E2E0] p-6 sm:p-8 bg-[#FBFBFB] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-3">
                {selectedLiveUrl && (
                  <a
                    href={selectedLiveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FF3B00] text-white px-5 py-3 text-sm font-medium hover:bg-[#111111] transition-colors"
                  >
                    <span>Buka Demo Langsung</span>
                    <span>↗</span>
                  </a>
                )}
                {selectedRepoUrl ? (
                  <a
                    href={selectedRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#111111] text-white px-5 py-3 text-sm font-medium hover:bg-[#FF3B00] transition-colors"
                  >
                    <span>Repositori GitHub</span>
                    <span>↗</span>
                  </a>
                ) : (
                  <a
                    href={githubProfileHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#111111] text-white px-5 py-3 text-sm font-medium hover:bg-[#FF3B00] transition-colors"
                  >
                    <span>Lihat Profil GitHub</span>
                    <span>↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
