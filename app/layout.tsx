import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://fesnukal.github.io/protofolio";
const siteTitle = `${portfolioData.profile.name} — ${portfolioData.profile.role}`;
const siteDescription = portfolioData.profile.subheadline;

export const metadata: Metadata = {
  metadataBase: new URL("https://fesnukal.github.io"),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    portfolioData.profile.name,
    "Portofolio Web Developer",
    "Laravel Developer",
    "Sistem Informasi",
    "Institut Widya Pratama",
    "Magang Web Developer",
    "Pekalongan",
    "Batang",
  ],
  authors: [{ name: portfolioData.profile.name }],
  alternates: {
    canonical: "/protofolio",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: `Portofolio ${portfolioData.profile.name}`,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/protofolio/Foto.jpeg",
        alt: `Foto ${portfolioData.profile.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/protofolio/Foto.jpeg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#FBFBFB] text-[#111111] font-sans selection:bg-[#FF3B00] selection:text-white">
        {children}
      </body>
    </html>
  );
}
