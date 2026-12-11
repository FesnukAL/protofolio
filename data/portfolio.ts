export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  description?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  category: "Web App" | "Frontend" | "Full-Stack" | "Desktop App";
  role: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  accentTone: string;
  pattern: "grid" | "diagonal" | "bars" | "dots";
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    shortName: string;
    role: string;
    headline: string[];
    subheadline: string;
    location: string;
    coordinates: string;
    timezone: string;
    availability: string;
    photoUrl: string;
    photoCaption: string;
    focus: string;
    education: string;
    bioParagraphs: string[];
    internshipRoles: string[];
    internshipMode: string;
    email?: string;
    whatsappUrl?: string;
    cvUrl?: string;
    socials: SocialLink[];
  };
  stats: {
    value: number;
    suffix: string;
    label: string;
  }[];
  workflow: WorkflowStep[];
  experiences: ExperienceItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
}

/**
 * ============================================================
 * DATA PORTOFOLIO TERPUSAT
 * Cukup ubah file ini untuk mengupdate foto, CV, kontak,
 * link sosial media, maupun link repositori/demo proyek.
 * ============================================================
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: "Muhamad Afifudin Albar",
    shortName: "MA.",
    role: "Web Developer & IT Lab Assistant",
    headline: ["Merancang &", "membangun sistem", "yang terstruktur."],
    subheadline:
      "Fokus pada pengembangan aplikasi web berbasis Laravel, PHP, dan MySQL dengan arsitektur rapi, alur jelas, serta mudah dirawat.",
    location: "Batang & Pekalongan, Indonesia (WIB)",
    coordinates: "6.8886° S, 109.6753° E",
    timezone: "Asia/Jakarta",
    availability: "Open Internship / Magang & Kolaborasi",
    photoUrl: "/Foto.jpeg", // File foto di dalam folder `public/Foto.jpeg`
    photoCaption: "Institut Widya Pratama — Sistem Informasi",
    focus: "Web Engineering, Data & System Design",
    education: "S1 Sistem Informasi — Institut Widya Pratama",
    bioParagraphs: [
      "Saya mengembangkan aplikasi web dan sistem informasi mulai dari perancangan skema basis data, pemodelan alur sistem, hingga antarmuka yang bersih dan fungsional. Saya terbiasa bekerja dengan struktur MVC, routing eksplisit, serta lingkungan pengembangan lokal yang stabil.",
      "Selain membangun aplikasi web dengan Laravel, Livewire, dan CodeIgniter, saya juga aktif mendampingi praktikum dan pengelolaan laboratorium komputer serta mengolah data menggunakan MySQL, Python, dan Pentaho Data Integration.",
    ],
    internshipRoles: [
      "Web Developer (Laravel / PHP)",
      "System Analyst & Database",
      "IT Support / Lab & Infrastructure",
    ],
    internshipMode: "On-site (Batang / Pekalongan / Sekitarnya) & Remote",

    // ==========================================================
    // KONTAK LANGSUNG & CV (ISI SENDIRI SAAT SIAP)
    // Tombol otomatis muncul begitu string di bawah diisi.
    // ==========================================================
    email: "", // Contoh: "afifudinalbar@gmail.com"
    whatsappUrl: "", // Contoh: "https://wa.me/6281234567890"
    cvUrl: "", // Contoh: "/CV-Muhamad-Afifudin-Albar.pdf" (taruh di folder public/) atau link Google Drive

    // ==========================================================
    // SOSIAL MEDIA & JEJAK KARYA (UPDATE LINK DI SINI)
    // Jika `href` dikosongkan (""), kartu tetap tampil rapi
    // tanpa mengarah ke link rusak/404.
    // ==========================================================
    socials: [
      {
        label: "LinkedIn",
        href: "", // <-- Isi URL LinkedIn aslimu, misal: "https://www.linkedin.com/in/username-kamu/"
        handle: "Muhamad Afifudin Albar",
        description: "Profil profesional, riwayat akademik & koneksi magang",
      },
      {
        label: "GitHub",
        href: "https://github.com/FesnukAL",
        handle: "FesnukAL",
        description: "Repositori source code proyek Laravel, Java MVC & eksperimen",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/afifudinalbar_/",
        handle: "@afifudinalbar_",
        description: "Aktivitas keseharian, kampus & dokumentasi kegiatan",
      },
    ],
  },

  stats: [
    { value: 4, suffix: "+", label: "Proyek Sistem Terbangun" },
    { value: 3, suffix: "", label: "Bidang: Web, Data & Lab" },
    { value: 15, suffix: "+", label: "Tools & Teknologi Aktif" },
    { value: 100, suffix: "%", label: "Siap Magang & Kolaborasi" },
  ],

  workflow: [
    {
      step: "01",
      title: "Pemodelan & Basis Data",
      detail:
        "Memetakan alur proses bisnis menggunakan UML/PlantUML serta merancang relasi tabel MySQL yang rapi sebelum menulis kode.",
    },
    {
      step: "02",
      title: "Arsitektur MVC Terstruktur",
      detail:
        "Membangun logika backend dengan Laravel, Livewire, atau Java MVC agar pemisahan data, validasi, dan tampilan mudah dirawat.",
    },
    {
      step: "03",
      title: "Antarmuka Bersih & Responsif",
      detail:
        "Menyusun halaman publik dan dashboard operasional dengan Tailwind CSS atau Mazer UI yang cepat dipahami pengguna.",
    },
    {
      step: "04",
      title: "Pengujian & Koordinasi Tim",
      detail:
        "Terbiasa mengelola lingkungan lokal (Laragon/Docker/Linux), Git workflow, serta koordinasi teknis di laboratorium komputer.",
    },
  ],

  experiences: [
    {
      period: "2026",
      role: "Full-Stack Web Developer",
      organization: "Proyek Instansi, Organisasi & Aplikasi Web",
      summary:
        "Membangun portal pendaftaran pelatihan, situs dan dashboard manajemen yayasan, serta aplikasi web escrow menggunakan Laravel, Livewire, dan MySQL.",
    },
    {
      period: "2025 — 2026",
      role: "Asisten Laboratorium & Koor Pagi",
      organization: "UPT Komputer — Institut Widya Pratama",
      summary:
        "Membantu pelaksanaan praktikum, koordinasi jadwal dan tim asisten, serta perawatan perangkat dan lingkungan laboratorium komputer.",
    },
    {
      period: "2022 (3 Bulan)",
      role: "Peserta Magang / PKL",
      organization: "Dinas Komunikasi dan Informatika (Diskominfo)",
      summary:
        "Melaksanakan praktik kerja lapangan selama 3 bulan, membantu dukungan teknis operasional TI, pengelolaan data, serta administrasi sistem informasi instansi.",
    },
  ],

  skills: [
    {
      category: "Web & Frontend",
      items: ["Laravel 12", "Livewire", "CodeIgniter 4", "Tailwind CSS", "Bootstrap & Mazer"],
    },
    {
      category: "Backend, Data & Desktop",
      items: ["PHP", "MySQL", "Python", "Pentaho Data Integration", "Java Swing & JasperReports"],
    },
    {
      category: "Infrastructure & Tools",
      items: ["Git & GitHub", "Laragon & XAMPP", "Docker & Linux", "Cisco Packet Tracer", "PlantUML & VS Code"],
    },
  ],

  projects: [
    {
      id: "portal-pelatihan-dinpora",
      index: "01",
      title: "Portal Pendaftaran Pelatihan Dinpora",
      year: "2026",
      category: "Full-Stack",
      role: "Full-Stack Web Developer",
      summary:
        "Aplikasi web pendaftaran program dan pelatihan untuk Dinpora Kota Pekalongan berbasis Laravel dan MySQL.",
      description:
        "Dirancang untuk mempermudah pendaftaran peserta pelatihan serta pengelolaan data program secara terpusat. Dilengkapi autentikasi pengguna, validasi data pendaftar, serta manajemen program dan peserta terstruktur di MySQL.",
      highlights: [
        "Alur pendaftaran program dan pengelolaan data peserta berbasis Laravel 12 & MySQL.",
        "Sistem autentikasi dan manajemen hak akses yang rapi untuk kebutuhan operasional.",
        "Dashboard pengelolaan program serta rekapitulasi data pendaftar secara terpusat.",
      ],
      stack: ["Laravel 12", "MySQL", "Tailwind CSS", "PHP"],
      accentTone: "#FF3B00",
      pattern: "grid",
      // imageUrl: "/projects/dinpora.png", // <-- Opsional: screenshot proyek di folder public/
      // liveUrl: "", // <-- Opsional: isi link demo jika online
      // repoUrl: "https://github.com/FesnukAL/nama-repo", // <-- Isi link repo jika sudah publik
    },
    {
      id: "rekber-escrow-marketplace",
      index: "02",
      title: "Rekber Escrow Marketplace",
      year: "2026",
      category: "Web App",
      role: "Full-Stack Developer",
      summary:
        "Platform transaksi rekening bersama (escrow) dengan galeri multi-gambar produk dan kalkulasi biaya midman.",
      description:
        "Aplikasi web marketplace berbasis Laravel dan Mazer UI yang mendukung alur transaksi aman dengan perantara/midman, perhitungan biaya transaksi otomatis, serta dokumentasi diagram sistem menggunakan PlantUML.",
      highlights: [
        "Kalkulasi otomatis biaya layanan/midman dan alur status transaksi terstruktur.",
        "Antarmuka dashboard dan katalog produk berbasis Mazer UI dengan galeri multi-gambar.",
        "Didukung pemodelan alur sistem dan diagram menggunakan PlantUML.",
      ],
      stack: ["Laravel", "Mazer UI", "MySQL", "PlantUML"],
      accentTone: "#111111",
      pattern: "bars",
      // imageUrl: "/projects/rekber.png",
      // liveUrl: "",
      // repoUrl: "https://github.com/FesnukAL/nama-repo",
    },
    {
      id: "yayasan-azzamil-web",
      index: "03",
      title: "Website & Dashboard Yayasan Azzamil",
      year: "2026",
      category: "Full-Stack",
      role: "Web Developer",
      summary:
        "Website publik dinamis dan panel admin untuk pengelolaan konten serta informasi Yayasan Azzamil.",
      description:
        "Dikembangkan menggunakan Laravel 12, Livewire, dan Tailwind CSS agar pembaruan konten dan pengelolaan data berjalan responsif tanpa reload halaman yang berat, dipadukan dengan dashboard admin yang terorganisir.",
      highlights: [
        "Interaksi antarmuka dinamis menggunakan Livewire dan Laravel 12.",
        "Pemisahan jelas antara halaman publik informatif dan panel pengelolaan admin.",
        "Tata letak responsif dengan Tailwind CSS dan komponen dashboard terstruktur.",
      ],
      stack: ["Laravel 12", "Livewire", "Tailwind CSS", "MySQL"],
      accentTone: "#D9381E",
      pattern: "diagonal",
      // imageUrl: "/projects/azzamil.png",
      // liveUrl: "",
      // repoUrl: "https://github.com/FesnukAL/nama-repo",
    },
    {
      id: "pemesanan-tiket-wisata-mvc",
      index: "04",
      title: "Sistem Pemesanan Tiket Wisata",
      year: "2026",
      category: "Desktop App",
      role: "Desktop & Database Developer",
      summary:
        "Aplikasi desktop pemesanan tiket wisata berarsitektur MVC dengan MySQL dan cetak struk JasperReports.",
      description:
        "Dibangun menggunakan Java Swing di NetBeans 8.2 dengan pemisahan layer Model-View-Controller yang jelas, terhubung ke basis data MySQL, serta mendukung pencetakan bukti transaksi/struk melalui JasperReports.",
      highlights: [
        "Struktur kode terorganisir dengan pola MVC pada aplikasi desktop Java Swing.",
        "Integrasi langsung dengan basis data relasional MySQL untuk data tiket dan transaksi.",
        "Fitur cetak laporan dan struk transaksi menggunakan JasperReports.",
      ],
      stack: ["Java Swing", "MySQL", "JasperReports", "NetBeans"],
      accentTone: "#262626",
      pattern: "dots",
      // imageUrl: "/projects/tiket-wisata.png",
      // repoUrl: "https://github.com/FesnukAL/nama-repo",
    },
  ],
};
