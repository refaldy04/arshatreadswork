import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { business } from "@/data/business";

export const metadata: Metadata = { title: "Kebijakan privasi", description: "Cara arshatreadswork menangani brief pesanan dan pengalihan ke WhatsApp.", ...(business.siteUrl ? { alternates: { canonical: "/privasi" }, openGraph: { url: `${business.siteUrl}/privasi` } } : {}) };

export default function PrivacyPage() {
  return <main id="main" className="container privacy-page"><Link href="/" className="text-link"><ArrowLeft size={16} />Kembali ke beranda</Link><span className="eyebrow">ARSHATREADSWORK</span><h1>Kebijakan privasi</h1><p>Kami ingin Anda memahami apa yang terjadi ketika mengisi brief pesanan dan melanjutkan percakapan melalui website ini.</p>
    <section><h2>Informasi dalam form</h2><p>Form meminta nama, layanan, jenis produk, dan jumlah pesanan. Anda juga dapat menambahkan brand atau instansi, penyedia bahan, target selesai, serta detail kebutuhan. Informasi ini digunakan untuk menyusun teks brief di browser Anda.</p></section>
    <section><h2>Penyimpanan brief</h2><p>Website tidak mengirim isian form ke server aplikasi, tidak menyimpan brief dalam database, dan tidak menyimpan isian ke cookie atau penyimpanan lokal browser. Isian hanya berada pada halaman yang sedang dibuka dan hilang ketika halaman dimuat ulang atau ditutup. Tombol salin akan menempatkan brief ke clipboard perangkat atas tindakan Anda.</p></section>
    <section><h2>Melanjutkan ke WhatsApp</h2><p>Jika kontak bisnis telah tersedia, tombol WhatsApp membuka layanan pihak ketiga dengan teks brief pada tautannya. Teks tersebut diteruskan ke WhatsApp saat Anda membuka tautan, dan Anda masih perlu menekan tombol Kirim di WhatsApp untuk mengirim pesan kepada pemilik usaha. Hindari memasukkan informasi sensitif yang tidak diperlukan.</p><p>Penggunaan dan penyimpanan percakapan di layanan tersebut mengikuti <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">kebijakan privasi WhatsApp</a>. Desain atau foto referensi dikirim langsung melalui percakapan, bukan diunggah ke website.</p></section>
    <section><h2>Analitik dan layanan hosting</h2><p>MVP ini tidak memasang analitik pengunjung, pixel iklan, atau pelacak pemasaran. Penyedia hosting dapat memproses data teknis standar seperti alamat IP dan catatan permintaan untuk menjalankan serta menjaga keamanan layanan. Aset gambar dan font disajikan dari website ini.</p></section>
    <section><h2>Pertanyaan tentang privasi</h2><p>Untuk pertanyaan tentang brief dan penggunaan informasi dalam konsultasi, hubungi pemilik usaha melalui kontak yang tersedia di website. <Link href="/#penawaran">Kembali ke form penawaran</Link>.</p></section>
  </main>;
}
