import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { business } from "@/data/business";
import "./globals.css";

const manrope = localFont({ src: "../../public/fonts/manrope.ttf", variable: "--font-manrope", display: "swap", weight: "200 800" });
const display = localFont({ src: "../../public/fonts/dm-serif-display.ttf", variable: "--font-display", display: "swap", weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl ?? "http://localhost:3000"),
  title: { default: "arshatreadswork — Maklun & Custom Jahit", template: "%s | arshatreadswork" },
  description: business.description,
  ...(business.siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: { type: "website", locale: "id_ID", siteName: business.name, title: "Dari ide, jadi nyata. — arshatreadswork", description: business.description, ...(business.siteUrl ? { url: business.siteUrl } : {}) },
  twitter: { card: "summary_large_image", title: "arshatreadswork — Maklun & Custom Jahit", description: business.description },
  robots: { index: Boolean(business.siteUrl), follow: Boolean(business.siteUrl) },
};

export const viewport: Viewport = { themeColor: "#f7f5ef" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" className={`${manrope.variable} ${display.variable}`}><body><a className="skip-link" href="#main">Langsung ke konten</a><Header />{children}<Footer /></body></html>;
}
