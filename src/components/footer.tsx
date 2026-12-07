import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { business, hasWhatsApp } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const url = buildWhatsAppUrl(business.whatsappNumber, "Halo arshatreadswork, saya ingin konsultasi tentang kebutuhan jahit.");
  return <footer className="site-footer">
    <div className="container footer-top"><div><Brand light /><p>Dari ide Anda, menjadi sesuatu<br />yang bisa dikenakan.</p></div>
      <div className="footer-links"><span>JELAJAHI</span><Link href="/#layanan">Layanan</Link><Link href="/#portfolio">Galeri</Link><Link href="/#proses">Cara pesan</Link><Link href="/#faq">Pertanyaan umum</Link></div>
      <div className="footer-contact"><span>MARI TERHUBUNG</span><a href={url ?? "/#penawaran"} target={hasWhatsApp ? "_blank" : undefined} rel={hasWhatsApp ? "noopener noreferrer" : undefined}>{hasWhatsApp ? "Konsultasi via WhatsApp" : "Ceritakan kebutuhan Anda"}<ArrowUpRight size={18} /></a>{business.location && <p>{business.location}</p>}{business.address && <p>{business.address}</p>}{business.hours && <p>{business.hours}</p>}<p>Maklun & custom jahit<br />Penawaran sesuai kebutuhan pesanan.</p></div>
    </div>
    <div className="container footer-bottom"><p>© {new Date().getFullYear()} {business.name}.</p><Link href="/privasi">Kebijakan privasi</Link><span>Dibuat dengan perhatian pada detail.</span></div>
  </footer>;
}
