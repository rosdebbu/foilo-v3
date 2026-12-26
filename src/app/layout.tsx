import type { Metadata } from "next";
import { Inter, Indie_Flower } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const indieFlower = Indie_Flower({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-indie-flower",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://itzdebjijttt.vercel.app"),
  title: PROFILE.title,
  description:
    "Debjit Das — Undergraduate Research Fellow at SRMIST, NASA Space Apps 2026 Global Nominee, WebAssembly/Rust CFD & AI/ML Engineer.",
  openGraph: {
    title: PROFILE.title,
    description:
      "Full-Stack, AI/ML & Scientific Computing. WebAssembly/Rust CFD solvers, NASA Space Apps 2026 Global Nominee, published Zenodo author.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: PROFILE.title,
    description:
      "Full-Stack, AI/ML & Scientific Computing · SRMIST Research Fellow · NASA Space Apps 2026 Global Nominee.",
    creator: "@debjittt_das",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${indieFlower.variable}`}>
      <body className="cutting-mat-bg min-h-screen text-[#e8e5d6] selection:bg-[#f57050]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
