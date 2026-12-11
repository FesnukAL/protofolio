import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FBFBFB] text-[#111111] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-xl border border-[#111111] bg-white p-8 sm:p-12 shadow-[8px_8px_0px_0px_rgba(17,17,17,0.08)]">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#7A7A7A] pb-4 border-b border-[#E2E2E0]">
          <span>ERROR — 404</span>
          <span className="text-[#FF3B00] font-semibold">● NOT FOUND</span>
        </div>

        <div className="py-8 space-y-4">
          <p className="font-mono text-5xl sm:text-6xl font-semibold tracking-tighter text-[#111111]">
            404<span className="text-[#FF3B00]">.</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111]">
            Halaman tidak ditemukan
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#595959]">
            Tautan yang kamu tuju tidak tersedia atau telah dipindahkan. Silakan
            kembali ke halaman utama portofolio {portfolioData.profile.name}.
          </p>
        </div>

        <div className="pt-4 border-t border-[#E2E2E0] flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-[#111111] text-white px-6 py-3.5 text-sm font-medium hover:bg-[#FF3B00] transition-colors"
          >
            <span>←</span>
            <span>Kembali ke Beranda</span>
          </Link>
          <span className="font-mono text-xs text-[#7A7A7A]">
            {portfolioData.profile.shortName}
          </span>
        </div>
      </div>
    </main>
  );
}
