import { getSiteUrl, isWhatsAppNumber } from "@/lib/config";

export const business = {
  name: "arshatreadswork",
  descriptor: "Maklun & custom jahit",
  description: "Usaha konveksi keluarga untuk kebutuhan maklun dan custom jahit. Ceritakan ide, bahan, dan kebutuhan pesanan Anda untuk mendapatkan penawaran yang sesuai.",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "",
  siteUrl: getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  // Isi hanya dengan informasi yang telah dikonfirmasi pemilik.
  location: "",
  address: "",
  hours: "",
};

export const hasWhatsApp = isWhatsAppNumber(business.whatsappNumber);

export const navigation = [
  { label: "Layanan", href: "/#layanan" },
  { label: "Galeri", href: "/#portfolio" },
  { label: "Cara pesan", href: "/#proses" },
  { label: "Tentang", href: "/#tentang" },
];
