import { existsSync } from "node:fs";
import { getSiteUrl, isWhatsAppNumber } from "../src/lib/config";
import { portfolio } from "../src/data/portfolio";

// Node 20.12+ menyediakan loadEnvFile. Variabel shell tetap diprioritaskan.
for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) process.loadEnvFile(file);
}

const checks = [
  ["Nomor WhatsApp internasional valid", isWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "")],
  ["URL produksi HTTPS valid", Boolean(getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL))],
  ["Portofolio asli sudah diisi", portfolio.length > 0],
  ["File gambar portofolio tersedia", portfolio.every((item) => item.image.startsWith("/images/") && existsSync(`public${item.image}`))],
] as const;

for (const [label, passed] of checks) console.log(`${passed ? "OK" : "BELUM"} — ${label}`);
console.log("Konfirmasi juga izin foto, informasi usaha, dan uji nomor tujuan dengan pemilik sebelum publikasi.");
if (checks.some(([, passed]) => !passed)) process.exitCode = 1;
