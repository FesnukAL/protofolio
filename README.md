# Portofolio — Muhamad Afifudin Albar

Website portofolio interaktif bergaya **Swiss Minimalist** milik **Muhamad Afifudin Albar** (Web Developer & IT Lab Assistant — S1 Sistem Informasi, Institut Widya Pratama).

## Teknologi Utama
- **Next.js 16** (App Router & Turbopack)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **GSAP (`gsap` + `ScrollTrigger`)** untuk animasi interaktif, *kinetic marquee*, kursor kontekstual, dan *3D portrait tilt*

## Struktur Utama
- `data/portfolio.ts` — Sumber data terpusat untuk biodata, pengalaman kerja/magang, keahlian, dan daftar proyek.
- `components/` — Komponen antarmuka modular berbasis GSAP (`HeroSection`, `AboutSection`, `ProjectsSection`, `WorkflowSection`, `ContactFooter`, dll.).
- `app/` — Konfigurasi routing, metadata, dan *global styles*.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser untuk melihat hasilnya.
