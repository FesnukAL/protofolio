"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

function isValidSocialHref(href: string) {
  const trimmed = href.trim();
  if (!trimmed || trimmed === "#") return false;
  if (trimmed.includes("linkedin.com/in/username")) return false;
  return true;
}

function SocialBrandLogo({
  label,
  className = "w-7 h-7",
}: {
  label: string;
  className?: string;
}) {
  const uid = useId();
  const key = label.toLowerCase();

  // Official LinkedIn Blue (#0A66C2)
  if (key.includes("linkedin")) {
    return (
      <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#0A66C2" />
        <path
          fill="#FFFFFF"
          d="M15.6 19.5h4.8V35h-4.8V19.5Zm2.4-7.7a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6ZM23.4 19.5H28v2.1h.07c.64-1.2 2.2-2.48 4.53-2.48 4.85 0 5.75 3.19 5.75 7.34V35h-4.8v-7.57c0-1.8-.03-4.13-2.51-4.13-2.52 0-2.9 1.97-2.9 4V35h-4.74V19.5Z"
        />
      </svg>
    );
  }

  // Official GitHub Octocat (#181717)
  if (key.includes("github")) {
    return (
      <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#181717" />
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 9C15.71 9 9 15.72 9 24.02c0 6.64 4.3 12.27 10.26 14.26.75.14 1.02-.33 1.02-.72 0-.36-.01-1.31-.02-2.57-4.17.91-5.05-2.01-5.05-2.01-.68-1.73-1.67-2.19-1.67-2.19-1.36-.93.1-.91.1-.91 1.51.11 2.3 1.55 2.3 1.55 1.34 2.3 3.51 1.63 4.37 1.25.13-.97.52-1.63.95-2.01-3.33-.38-6.83-1.67-6.83-7.42 0-1.64.58-2.98 1.54-4.03-.15-.38-.67-1.91.15-3.98 0 0 1.26-.4 4.12 1.54a14.3 14.3 0 0 1 7.52 0c2.86-1.94 4.12-1.54 4.12-1.54.82 2.07.3 3.6.15 3.98.96 1.05 1.54 2.39 1.54 4.03 0 5.77-3.51 7.03-6.85 7.41.54.47 1.02 1.39 1.02 2.8 0 2.02-.02 3.65-.02 4.15 0 .4.27.87 1.03.72A15.03 15.03 0 0 0 39 24.02C39 15.72 32.29 9 24 9Z"
        />
      </svg>
    );
  }

  // Official Instagram Multi-Stop Gradient
  if (key.includes("instagram")) {
    const grad1 = `ig-radial-${uid}`;
    const grad2 = `ig-blue-${uid}`;
    return (
      <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <radialGradient id={grad1} cx="30%" cy="107%" r="125%">
            <stop offset="0%" stopColor="#FDF497" />
            <stop offset="8%" stopColor="#FDF497" />
            <stop offset="45%" stopColor="#FD5949" />
            <stop offset="62%" stopColor="#D6249F" />
            <stop offset="92%" stopColor="#285AEB" />
          </radialGradient>
          <linearGradient id={grad2} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#405DE6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FD1D1D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="11" fill={`url(#${grad1})`} />
        <rect width="48" height="48" rx="11" fill={`url(#${grad2})`} />
        <rect
          x="10.5"
          y="10.5"
          width="27"
          height="27"
          rx="7.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.8"
        />
        <circle
          cx="24"
          cy="24"
          r="6.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.8"
        />
        <circle cx="32.2" cy="15.8" r="1.8" fill="#FFFFFF" />
      </svg>
    );
  }

  // Official WhatsApp Green (#25D366)
  if (key.includes("whatsapp") || key.includes("wa")) {
    return (
      <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#25D366" />
        <path
          fill="#FFFFFF"
          d="M24.04 10C16.3 10 10 16.28 10 24.02c0 2.47.65 4.89 1.88 7.01L10 38l7.18-1.88a14.02 14.02 0 0 0 6.86 1.78c7.74 0 14.01-6.28 14.01-14.02C38.05 16.28 31.78 10 24.04 10Zm8.2 19.83c-.34.97-2.01 1.85-2.79 1.97-.72.11-1.63.16-2.64-.16-.61-.2-1.39-.46-2.39-.89-4.2-1.81-6.95-6.05-7.16-6.33-.2-.28-1.71-2.27-1.71-4.33 0-2.06 1.08-3.07 1.46-3.49.38-.42.84-.52 1.12-.52.28 0 .56.01.8.02.26.01.6-.1.94.72.35.84 1.18 2.89 1.29 3.1.1.21.17.46.03.74-.14.28-.21.45-.42.7-.21.24-.44.54-.63.73-.21.21-.43.44-.18.86.24.42 1.08 1.78 2.32 2.89 1.6 1.42 2.94 1.86 3.36 2.07.42.21.66.17.91-.1.24-.28 1.05-1.22 1.33-1.64.28-.42.56-.35.94-.21.38.14 2.44 1.15 2.86 1.36.42.21.7.31.8.49.1.17.1 1.01-.24 1.98Z"
        />
      </svg>
    );
  }

  // Email / Mail (#FF3B00 Swiss Accent)
  if (key.includes("email") || key.includes("mail") || key.includes("gmail")) {
    return (
      <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#FF3B00" />
        <rect
          x="10"
          y="14"
          width="28"
          height="20"
          rx="2.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.6"
        />
        <path
          d="m11 16 13 10 13-10"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Official TikTok (#000000 with #25F4EE & #FE2C55)
  if (key.includes("tiktok")) {
    return (
      <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#000000" />
        <path
          fill="#25F4EE"
          d="M31.6 18.2a7.5 7.5 0 0 1-4.4-1.4v9.6a7.7 7.7 0 1 1-6.6-7.6v4.1a3.6 3.6 0 1 0 2.5 3.5V11h4.1a7.5 7.5 0 0 0 4.4 5.1v2.1Z"
          transform="translate(-1.2 -1)"
        />
        <path
          fill="#FE2C55"
          d="M31.6 18.2a7.5 7.5 0 0 1-4.4-1.4v9.6a7.7 7.7 0 1 1-6.6-7.6v4.1a3.6 3.6 0 1 0 2.5 3.5V11h4.1a7.5 7.5 0 0 0 4.4 5.1v2.1Z"
          transform="translate(1.2 1)"
        />
        <path
          fill="#FFFFFF"
          d="M31.6 18.2a7.5 7.5 0 0 1-4.4-1.4v9.6a7.7 7.7 0 1 1-6.6-7.6v4.1a3.6 3.6 0 1 0 2.5 3.5V11h4.1a7.5 7.5 0 0 0 4.4 5.1v2.1Z"
        />
      </svg>
    );
  }

  // Official YouTube (#FF0000)
  if (key.includes("youtube")) {
    return (
      <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#FF0000" />
        <path fill="#FFFFFF" d="M20 17.5v13l11-6.5-11-6.5Z" />
      </svg>
    );
  }

  // Official X / Twitter
  if (key === "x" || key.includes("twitter")) {
    return (
      <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#000000" />
        <path
          fill="#FFFFFF"
          d="M28.9 13h4.1l-9 10.3L34.6 37h-8.3l-6.5-8.5L12.4 37H8.3l9.6-11L7.8 13h8.5l5.9 7.8L28.9 13Zm-1.4 21.6h2.3L15.1 15.3h-2.5l14.9 19.3Z"
        />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#FF3B00" />
      <circle
        cx="24"
        cy="24"
        r="11"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
      />
      <path
        d="M13.5 20.5h21M13.5 27.5h21M24 13a17 17 0 0 1 0 22M24 13a17 17 0 0 0 0 22"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function ContactFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".contact-header-line", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
          },
        });

        gsap.from(".contact-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
          },
        });
      }, footerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const { profile } = portfolioData;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const cleanEmail = profile.email?.trim() || "";
  const cleanWhatsapp = profile.whatsappUrl?.trim() || "";
  const cleanCv = profile.cvUrl?.trim() || "";
  const resolvedCvHref = cleanCv
    ? cleanCv.startsWith("http")
      ? cleanCv
      : `${basePath}${cleanCv}`
    : "";
  const hasDirectCta = Boolean(cleanEmail || cleanWhatsapp || resolvedCvHref);

  return (
    <footer id="kontak" ref={footerRef} className="bg-[#FBFBFB]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-12">
        <div className="relative flex items-baseline justify-between pb-4 mb-12">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-[#FF3B00]">04</span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111]">
              Open Magang & Kontak
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-xs uppercase tracking-wider text-[#7A7A7A]">
            INTERNSHIP & NETWORK
          </span>
          <div className="contact-header-line absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111]" />
        </div>

        <div className="contact-reveal border border-[#111111] bg-white p-6 sm:p-10 mb-10 shadow-[8px_8px_0px_0px_rgba(17,17,17,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 bg-[#FF3B00]/10 border border-[#FF3B00]/30 px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#111111]">
                <span className="h-2 w-2 rounded-full bg-[#FF3B00]" />
                <span>Status: Terbuka untuk Magang / PKL</span>
              </div>

              <h3 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#111111]">
                Siap berkontribusi dalam program magang & pengembangan sistem
                <span className="text-[#FF3B00]">.</span>
              </h3>

              <p className="text-base text-[#4A4A4A] max-w-2xl leading-relaxed pt-1">
                Saat ini saya terbuka untuk kesempatan{" "}
                <strong className="text-[#111111] font-semibold">
                  Magang / Praktik Kerja Lapangan (PKL)
                </strong>{" "}
                maupun kolaborasi proyek aplikasi web dan sistem informasi.
                Silakan terhubung langsung melalui kanal kontak atau media
                sosial di bawah ini.
              </p>

              {hasDirectCta && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {cleanEmail && (
                    <a
                      href={`mailto:${cleanEmail}`}
                      data-cursor="EMAIL"
                      className="inline-flex items-center gap-2.5 bg-[#111111] text-white px-5 py-3 text-sm font-medium hover:bg-[#FF3B00] transition-colors"
                    >
                      <span>Kirim Email</span>
                      <span className="font-mono text-xs">↗</span>
                    </a>
                  )}
                  {cleanWhatsapp && (
                    <a
                      href={cleanWhatsapp}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="WHATSAPP"
                      className="inline-flex items-center gap-2.5 border border-[#111111] bg-white px-5 py-3 text-sm font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      <span>Hubungi via WhatsApp</span>
                      <span className="font-mono text-xs">↗</span>
                    </a>
                  )}
                  {resolvedCvHref && (
                    <a
                      href={resolvedCvHref}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="UNDUH CV"
                      className="inline-flex items-center gap-2.5 border border-[#E2E2E0] bg-[#FBFBFB] px-5 py-3 text-sm font-medium text-[#111111] hover:border-[#FF3B00] hover:text-[#FF3B00] transition-colors"
                    >
                      <span>Unduh CV (PDF)</span>
                      <span className="font-mono text-xs">↓</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 border border-[#E2E2E0] bg-[#FBFBFB] p-5 sm:p-6 space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A7A7A] mb-2">
                  Bidang yang Diminati
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.internshipRoles.map((role) => (
                    <span
                      key={role}
                      className="font-mono text-xs px-2.5 py-1 bg-white border border-[#E2E2E0] text-[#111111]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E2E0] grid grid-cols-1 gap-3 text-xs">
                <div>
                  <span className="font-mono uppercase tracking-wider text-[#7A7A7A] block mb-0.5">
                    Preferensi Lokasi & Mode
                  </span>
                  <span className="text-sm font-medium text-[#111111]">
                    {profile.internshipMode}
                  </span>
                </div>
                <div>
                  <span className="font-mono uppercase tracking-wider text-[#7A7A7A] block mb-0.5">
                    Institusi
                  </span>
                  <span className="text-sm font-medium text-[#111111]">
                    {profile.education}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-reveal">
          <p className="font-mono text-xs uppercase tracking-wider text-[#7A7A7A] mb-4">
            Hubungi & Lihat Jejak Karya Melalui
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#111111]">
            {profile.socials.map((social, idx) => {
              const activeLink = isValidSocialHref(social.href);
              const isMailto = social.href.trim().startsWith("mailto:");

              if (!activeLink) {
                return (
                  <div
                    key={social.label}
                    className="relative overflow-hidden border-r border-b border-[#111111] bg-[#FBFBFB] p-6 sm:p-7 flex flex-col justify-between min-h-[215px]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1 border border-[#E2E2E0] shadow-xs opacity-85">
                          <SocialBrandLogo
                            label={social.label}
                            className="w-9 h-9"
                          />
                        </span>
                        <span className="font-mono text-xs text-[#7A7A7A]">
                          0{idx + 1}
                        </span>
                      </div>

                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-[#E2E2E0] bg-white text-[#7A7A7A]">
                        Segera Diperbarui
                      </span>
                    </div>

                    <div className="mt-8">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-2xl font-semibold tracking-tight text-[#111111]">
                          {social.label}
                        </h4>
                        <span className="font-mono text-xs text-[#7A7A7A] truncate max-w-[160px]">
                          {social.handle}
                        </span>
                      </div>
                      {social.description && (
                        <p className="text-xs leading-relaxed text-[#595959] mt-2">
                          {social.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isMailto ? undefined : "_blank"}
                  rel={isMailto ? undefined : "noreferrer"}
                  data-cursor="BUKA"
                  className="group relative overflow-hidden border-r border-b border-[#111111] bg-white p-6 sm:p-7 flex flex-col justify-between min-h-[215px] transition-colors"
                >
                  {/* Animated Dark Curtain Sweep */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#111111] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                  />

                  {/* Top Row */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1 border border-[#E2E2E0] shadow-xs group-hover:scale-105 group-hover:border-white/30 transition-transform duration-300">
                        <SocialBrandLogo
                          label={social.label}
                          className="w-9 h-9"
                        />
                      </span>
                      <span className="font-mono text-xs text-[#7A7A7A] group-hover:text-white/60 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <span className="inline-flex h-9 w-9 items-center justify-center border border-[#E2E2E0] group-hover:border-[#FF3B00] group-hover:bg-[#FF3B00] text-[#111111] group-hover:text-white transition-all duration-300">
                      <span className="font-mono text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                        ↗
                      </span>
                    </span>
                  </div>

                  {/* Bottom Row */}
                  <div className="relative z-10 mt-8">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-2xl font-semibold tracking-tight text-[#111111] group-hover:text-white transition-colors">
                        {social.label}
                      </h4>
                      <span className="font-mono text-xs text-[#595959] group-hover:text-[#FF3B00] transition-colors truncate max-w-[160px]">
                        {social.handle}
                      </span>
                    </div>
                    {social.description && (
                      <p className="text-xs leading-relaxed text-[#595959] group-hover:text-white/75 mt-2 transition-colors">
                        {social.description}
                      </p>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#E2E2E0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-[#7A7A7A]">
          <p>
            © 2026 {profile.name} — Dirancang dengan gaya Swiss Minimalist &
            GSAP.
          </p>
          <a
            href="#top"
            data-cursor="ATAS"
            className="inline-flex items-center gap-2 text-[#111111] font-medium hover:text-[#FF3B00] transition-colors"
          >
            <span>Kembali ke atas</span>
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
