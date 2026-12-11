"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "biodata", index: "01", label: "Biodata" },
  { id: "proyek", index: "02", label: "Proyek" },
  { id: "cara-kerja", index: "03", label: "Cara Kerja" },
  { id: "kontak", index: "04", label: "Magang & Kontak" },
];

export function Navbar() {
  const [time, setTime] = useState<string>("");
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: portfolioData.profile.timezone,
      }).format(now);
      setTime(`${formatted} WIB`);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const heroEl = document.getElementById("top");
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target.id === "top") {
            setActiveId("");
          } else {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    if (heroEl) observer.observe(heroEl);
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#FBFBFB]/90 backdrop-blur-md border-b border-[#E2E2E0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#top"
          data-cursor="ATAS"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-[#111111]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center bg-[#111111] text-white font-mono text-xs transition-colors group-hover:bg-[#FF3B00]">
            {portfolioData.profile.shortName}
          </span>
          <span className="hidden sm:inline">{portfolioData.profile.name}</span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 group inline-flex items-baseline gap-1.5 text-sm transition-colors ${
                  isActive
                    ? "text-[#111111] font-medium"
                    : "text-[#595959] hover:text-[#111111]"
                }`}
              >
                <span
                  className={`font-mono text-[11px] transition-colors ${
                    isActive
                      ? "text-[#FF3B00]"
                      : "text-[#8A8A8A] group-hover:text-[#FF3B00]"
                  }`}
                >
                  {item.index}
                </span>
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF3B00] origin-left transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Internship Pill + Live Clock + Mobile toggle */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#kontak"
            data-cursor="MAGANG"
            className="hidden sm:inline-flex items-center gap-2 border border-[#FF3B00]/30 bg-[#FF3B00]/8 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#111111] hover:bg-[#FF3B00] hover:text-white transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3B00] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3B00]" />
            </span>
            <span>Open Magang</span>
          </a>

          <div
            aria-live="off"
            className="hidden xl:flex items-center gap-2 font-mono text-xs text-[#595959] tabular-nums"
          >
            <span>{time || "--:--:-- WIB"}</span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu navigasi"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            className="lg:hidden font-mono text-xs uppercase tracking-wider px-3 py-1.5 border border-[#E2E2E0] text-[#111111] hover:border-[#111111] transition-colors"
          >
            {menuOpen ? "Tutup" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-[#E2E2E0] bg-[#FFFFFF]"
        >
          <nav
            aria-label="Navigasi seluler"
            className="max-w-[1320px] mx-auto px-5 py-4 flex flex-col divide-y divide-[#E2E2E0]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3 flex items-center justify-between text-sm transition-colors ${
                    isActive
                      ? "text-[#FF3B00] font-semibold"
                      : "text-[#111111] font-medium"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#FF3B00]">
                    {item.index}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
