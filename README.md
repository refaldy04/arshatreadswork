# Konveksi Maklun & Custom Jahit

> MVP website profil usaha dan permintaan penawaran jasa konveksi.

**Status:** MVP lokal sudah diimplementasikan; data kontak, foto produksi asli, dan deployment menunggu kesiapan pemilik.  
**Nama usaha:** arshatreadswork

## Menjalankan MVP

Gunakan Node.js 22.12+ atau 24 LTS dan npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`. Untuk PowerShell, `Copy-Item .env.example .env.local` juga dapat digunakan. Restart dev server setelah mengubah `.env.local`.

MVP memakai Next.js App Router, TypeScript, Tailwind CSS, font lokal, dan foto lokal. Tersedia landing page responsif, dua layanan, galeri, alur pemesanan, profil, FAQ, form brief dengan validasi, halaman privasi, gambar Open Graph, sitemap, dan robots.txt. Tidak memerlukan database atau backend terpisah.

### Konfigurasi pemilik

- Isi `NEXT_PUBLIC_WHATSAPP_NUMBER` dengan nomor bisnis internasional (digit saja, tanpa `+` atau spasi).
- Isi `NEXT_PUBLIC_SITE_URL` dengan origin HTTPS produksi, tanpa path. Selama kosong/tidak valid, halaman memakai `noindex` dan robots.txt melarang crawling; sitemap tidak mencantumkan URL contoh.
- Profil, alamat/area layanan, serta jam operasional dikelola di `src/data/business.ts`. Informasi yang masih kosong tidak ditampilkan. Nama arshatreadswork sudah diterapkan pada wordmark, teks halaman, metadata, dan pesan konsultasi; perubahan merek perlu memperbarui teks terkait juga.
- Layanan dan FAQ dikelola di `src/data/services.ts` dan `src/data/faq.ts`. Konfirmasi cakupan dan kebijakan dengan pemilik sebelum publikasi.
- Tambahkan foto hasil produksi asli ke `public/images/`, lalu isi `portfolio` di `src/data/portfolio.ts` dengan `id`, `title`, `category`, `description`, `image` (misalnya `/images/hasil-01.jpg`), dan `alt`. Galeri otomatis memakai data asli ketika sudah ada. Filter kategori muncul jika ada lebih dari satu kategori.
- Foto bawaan berlabel **foto referensi**, bukan portofolio usaha. Kredit dan sumber foto tersedia di `public/images/CREDITS.md`; lisensi font ada di `public/fonts/`.

Jika nomor WhatsApp belum tersedia atau formatnya salah, form tetap menyusun brief dan menyediakan tombol salin tanpa membuka nomor contoh. Setelah nomor valid diisi, submit yang lolos validasi membuka WhatsApp dengan pesan terisi. Pelanggan tetap menekan **Kirim** sendiri. Foto/desain referensi dibagikan dalam percakapan WhatsApp.

### Verifikasi dan build

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm run check:launch
npm run start
```

`test:e2e` menggunakan Chrome yang terpasang dan menjalankan server produksi secara otomatis. Pengujian mencakup desktop/mobile, overflow pada beberapa ukuran layar, navigasi, FAQ, validasi, salin brief, aksesibilitas, dan pencegahan submit tanpa JavaScript. Build terlebih dahulu. Screenshot tersimpan di `test-results/`.

`check:launch` memeriksa nomor WhatsApp, URL HTTPS, dan kesiapan file portofolio. Perintah ini sengaja gagal selama data wajib publikasi belum diisi. Build lokal tetap dapat dilakukan tanpa data tersebut. Konfirmasi izin foto, kebenaran informasi usaha, dan nomor tujuan secara manual; pemeriksaan format tidak membuktikan kepemilikan nomor.

Untuk deploy, gunakan hosting yang mendukung Next.js, jalankan `npm ci` dan `npm run build`, lalu `npm run start` bila hosting memerlukan proses server. Atur kedua environment variable **sebelum build** karena konfigurasi publik dipakai pada hasil build. Ulangi build setelah mengubah kontak atau domain. Kode ini belum dipublikasikan ke hosting.

### Menerima permintaan pelanggan

Brief masuk sebagai pesan WhatsApp biasa setelah pelanggan mengirimkannya. Pemilik memeriksa desain, jumlah, bahan, dan target tanggal; memberi estimasi; lalu menyepakati cakupan, pembayaran, dan jadwal secara manual. Form tidak mengonfirmasi pesanan atau menjamin tanggal produksi. Tidak ada penyimpanan brief, analitik, akun, atau pembayaran di aplikasi.

Spesifikasi awal di bawah tetap menjadi acuan scope. Checklist publikasi belum ditandai selesai karena masih memerlukan data asli dan verifikasi pemilik.

## 1. Project Overview

Website untuk usaha konveksi keluarga yang menyediakan layanan maklun (pengerjaan produksi berdasarkan pesanan) dan custom jahit. Website berfungsi sebagai etalase digital untuk memperkenalkan layanan, menunjukkan contoh hasil pekerjaan, dan menghubungkan calon pelanggan dengan pihak konveksi melalui WhatsApp.

Website tidak berfungsi sebagai toko online dengan harga tetap. Biaya produksi ditentukan setelah pemilik memahami spesifikasi pesanan, jenis bahan, tingkat kesulitan, jumlah, dan target pengerjaan.

## 2. Business Goals

- Membantu calon pelanggan menemukan dan memahami jasa konveksi.
- Meningkatkan kepercayaan melalui portofolio hasil produksi dan informasi usaha yang autentik.
- Mempermudah pelanggan memberikan brief pesanan sebelum konsultasi.
- Menghasilkan calon pelanggan (leads) yang siap berdiskusi melalui WhatsApp.
- Menekan biaya pengembangan dan pemeliharaan pada tahap awal.

**Indikator keberhasilan awal:** jumlah klik WhatsApp, permintaan penawaran yang masuk, dan jumlah permintaan yang berlanjut menjadi pesanan. Pencatatan dapat dilakukan manual oleh pemilik pada tahap MVP.

## 3. Target Users

| Pengguna | Kebutuhan |
| --- | --- |
| Pemilik clothing brand / UMKM | Partner produksi pakaian berdasarkan spesifikasi dan kuantitas |
| Reseller dan pemilik toko | Informasi kapasitas, jenis produk, dan biaya maklun |
| Komunitas, organisasi, perusahaan | Pembuatan pakaian sesuai desain dan kebutuhan kelompok |
| Pelanggan perorangan | Konsultasi jahit custom, jika tersedia |
| Pemilik usaha konveksi | Menerima brief dan menindaklanjuti permintaan calon pelanggan |

## 4. MVP Scope

### Must Have (P0)

- [ ] Landing page yang responsif (mobile-first).
- [ ] Profil usaha dan informasi kontak.
- [ ] Daftar layanan maklun dan custom jahit.
- [ ] Portofolio / galeri foto hasil pekerjaan.
- [ ] Penjelasan tahapan pemesanan.
- [ ] FAQ (minimum order, bahan, harga, estimasi produksi, pengiriman).
- [ ] Form permintaan penawaran yang menyusun pesan WhatsApp.
- [ ] Tombol WhatsApp yang mudah ditemukan.
- [ ] Metadata SEO dasar, sitemap, robots.txt, dan preview saat URL dibagikan.

### Nice to Have (P1, setelah MVP)

- Halaman khusus setiap layanan atau kategori produk.
- Filter galeri berdasarkan jenis pakaian.
- Testimoni pelanggan asli yang telah memperoleh izin publikasi.
- Integrasi peta lokasi yang telah dikonfirmasi pemilik.
- Analitik kunjungan dan klik CTA dengan konfigurasi privasi yang sesuai.

### Out of Scope (P2 / fase lanjutan)

- Akun pelanggan, login, dan dashboard admin.
- Keranjang belanja, checkout, dan payment gateway.
- Upload desain langsung ke server.
- Kalkulator harga otomatis, invoice, pengelolaan stok, dan tracking produksi.
- Database pesanan, CRM, dan integrasi ERP.
- Notifikasi WhatsApp otomatis melalui API.

Fitur di luar scope hanya dikembangkan jika terbukti dibutuhkan oleh alur operasional usaha.

## 5. Layanan

| Layanan | Deskripsi |
| --- | --- |
| Maklun konveksi | Pengerjaan produksi untuk pelanggan bisnis berdasarkan desain, spesifikasi, bahan, dan jumlah yang disepakati |
| Custom jahit | Pengerjaan pakaian sesuai kebutuhan dan desain pelanggan, termasuk konsultasi ukuran dan detail jahitan |

Kategori produk potensial: kaos, kemeja, seragam, hoodie, jaket, celana, atau produk lain yang memang dapat diproduksi oleh usaha. Daftar ini hanya contoh; jangan tampilkan kategori yang belum dikonfirmasi.

Jenis pekerjaan (potong, jahit, finishing, sablon/bordir), siapa yang menyediakan bahan, layanan pembuatan sampel, dan kapasitas produksi harus dikonfirmasi karena dapat berbeda untuk setiap usaha maklun.

## 6. Website Structure

MVP dapat menggunakan satu halaman utama dengan navigasi anchor.

| Section | Isi |
| --- | --- |
| `#home` | Hero, value proposition, CTA konsultasi / minta penawaran |
| `#layanan` | Kartu maklun dan custom jahit beserta cakupan pekerjaan |
| `#portfolio` | Galeri hasil produksi asli, kategori, dan deskripsi singkat |
| `#proses` | Tahapan konsultasi hingga penyerahan hasil |
| `#tentang` | Profil usaha, tim/fasilitas, lokasi dan keunggulan yang terverifikasi |
| `#faq` | Jawaban pertanyaan umum calon pelanggan |
| `#penawaran` | Form brief pesanan dan tombol WhatsApp |
| Footer | Kontak, jam operasional, area layanan, tautan kebijakan privasi |

Tambahkan halaman `/privasi` dengan penjelasan sederhana mengenai data form, pengalihan ke WhatsApp, dan analitik apabila digunakan.

### UI/UX Direction

- Profesional, sederhana, hangat, dan berorientasi pada kepercayaan.
- Foto asli produksi, bahan, mesin, detail jahitan, dan produk jadi menjadi fokus visual.
- Utamakan keterbacaan di smartphone, kontras yang baik, dan tombol yang mudah disentuh.
- CTA utama: **Minta Penawaran**. CTA sekunder: **Lihat Hasil Produksi**.
- Hindari klaim harga, pengalaman, kapasitas, testimoni, dan ketepatan waktu yang belum didukung informasi nyata.

## 7. Customer Journey

```mermaid
flowchart TD
    A[Calon pelanggan membuka website] --> B[Melihat layanan dan portofolio]
    B --> C[Mengisi brief atau klik konsultasi]
    C --> D[Membuka WhatsApp dengan pesan terisi]
    D --> E[Pelanggan mengirim pesan]
    E --> F[Pemilik membahas detail dan memberi penawaran]
    F --> G{Penawaran disetujui?}
    G -->|Ya| H[Kesepakatan pesanan dan pembayaran manual]
    G -->|Belum| I[Negosiasi atau tindak lanjut]
    H --> J[Produksi, QC, dan penyerahan sesuai kesepakatan]
```

Website bertanggung jawab hingga membuka percakapan WhatsApp. Negosiasi, konfirmasi pesanan, pembayaran, dan produksi dilakukan secara manual di luar website.

## 8. Quotation Form

| Field | Tipe | Wajib | Catatan |
| --- | --- | --- | --- |
| Nama pelanggan | Text | Ya | Nama individu atau penanggung jawab |
| Brand / instansi | Text | Tidak | Untuk kebutuhan bisnis atau organisasi |
| Layanan | Select | Ya | Maklun / Custom jahit |
| Jenis produk | Text / Select | Ya | Contoh: kaos, kemeja, seragam |
| Jumlah | Number | Ya | Bilangan bulat positif; MOQ mengikuti kebijakan usaha |
| Penyedia bahan | Select | Tidak | Pelanggan / konveksi / perlu konsultasi |
| Target selesai | Date | Tidak | Bukan jaminan tanggal produksi |
| Deskripsi pesanan | Textarea | Tidak | Bahan, ukuran, desain, finishing, kebutuhan khusus |

**Validasi:** field wajib terisi, input angka valid, batas panjang teks, dan tanggal target tidak di masa lalu. Tampilkan pesan kesalahan yang jelas. Semua input bersifat draft lokal dan tidak dikirim ke server aplikasi.

### WhatsApp Message Template

```text
Halo, saya ingin konsultasi dan meminta penawaran jasa konveksi.

Nama: [nama]
Brand/Instansi: [jika ada]
Layanan: [layanan]
Jenis produk: [produk]
Jumlah: [jumlah] pcs
Penyedia bahan: [jika ada]
Target selesai: [jika ada]
Detail pesanan: [deskripsi]

Mohon informasi estimasi biaya, minimum order, dan waktu pengerjaan. Terima kasih.
```

### WhatsApp Integration

```ts
const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
```

- Validasi konfigurasi nomor bisnis sebelum website dipublikasikan (format internasional, digit saja, tanpa `+`).
- Buka WhatsApp melalui tindakan klik pelanggan setelah validasi form berhasil.
- Pelanggan masih harus menekan **Send** sendiri; website tidak mengirim pesan secara otomatis.
- Sediakan CTA WhatsApp biasa jika pelanggan tidak ingin mengisi form.
- Desain/foto referensi dikirim pelanggan langsung melalui percakapan WhatsApp, bukan melalui server website.

## 9. Technical Stack (Proposed)

| Layer | Teknologi |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Content | Data statis TypeScript/JSON dan foto lokal |
| UI | Komponen React reusable |
| Validation | Validasi form client-side |
| Hosting | Managed hosting atau static hosting yang sesuai dengan konfigurasi Next.js |
| Version control | Git + GitHub |

### Architecture

```text
Browser
   |
   v
Next.js Website (static-first)
   |-- Service catalog / portfolio dari file data lokal
   |-- Form validation dan WhatsApp URL builder (client-side)
   |
   v
WhatsApp --> Pemilik usaha --> Penawaran manual
```

Gunakan komponen server untuk halaman informatif dan client component hanya jika membutuhkan interaktivitas. Tidak diperlukan backend terpisah, API, database, autentikasi, atau penyimpanan data pelanggan untuk MVP ini. Konten diperbarui melalui repository dan deploy ulang; panel pengelolaan konten bisa ditambahkan kemudian jika pemilik memerlukannya.

### Proposed Directory Structure

```text
konveksi-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── privasi/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── forms/quotation-form.tsx
│   ├── data/
│   │   ├── business.ts
│   │   ├── services.ts
│   │   ├── portfolio.ts
│   │   └── faq.ts
│   └── lib/whatsapp.ts
├── public/
│   └── images/
├── .env.example
├── .gitignore
└── README.md
```

### Environment Variables

```dotenv
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_SITE_URL=
```

`NEXT_PUBLIC_*` bersifat publik. Jangan menggunakan variabel tersebut untuk API key atau kredensial rahasia. Jika lokasi, kontak, dan jam operasional belum tersedia, jangan tampilkan data dummy sebagai fakta.

### Setup (setelah implementasi tersedia)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`. Isi konfigurasi lokal terlebih dahulu.

```bash
npm run build
npm run start
```

Jalankan lint dan type-check sesuai script di `package.json` sebelum deployment.

## 10. Non-functional Requirements

- **Performance:** optimasi foto, dimensi gambar yang stabil, lazy-loading galeri di bawah fold, dan minimalkan JavaScript.
- **Accessibility:** semantic HTML, label form, alt text, navigasi keyboard, fokus yang terlihat, dan kontras memadai.
- **SEO:** judul/deskripsi relevan, URL kanonis pada domain produksi, Open Graph, serta informasi usaha yang konsisten. Tambahkan data terstruktur bisnis hanya berdasarkan data valid.
- **Security:** HTTPS, batasi panjang input, encode pesan WhatsApp, jangan render input sebagai HTML, dan jangan memasukkan rahasia ke bundle publik.
- **Privacy:** tidak menyimpan brief di database, tidak memasukkan data form ke event analytics, dan jelaskan bahwa pesan akan dibuka di layanan WhatsApp pihak ketiga.
- **Maintainability:** konten bisnis terpusat dalam `src/data/` dan konfigurasi kontak mudah diperbarui.

## 11. Implementation Roadmap

| Milestone | Pekerjaan | Estimasi |
| --- | --- | --- |
| M1 — Discovery | Konfirmasi layanan, alur bisnis, aset dan identitas | 1 hari |
| M2 — Foundation | Setup repository, layout, tema dan konten utama | 1 hari |
| M3 — Website | Implementasi landing page, galeri, FAQ dan form WhatsApp | 2–3 hari |
| M4 — QA & Launch | Pengujian, revisi pemilik, domain dan deployment | 1–2 hari |

Estimasi total: 5–7 hari pengerjaan efektif oleh satu developer, bergantung pada kesiapan konten, foto, dan persetujuan pemilik. Ini estimasi awal, bukan komitmen deadline.

## 12. MVP Acceptance Criteria

- [ ] Website dapat diakses melalui URL production menggunakan HTTPS.
- [ ] Tampilan berjalan baik pada layar ponsel, tablet, dan desktop.
- [ ] Informasi bisnis dan jenis layanan telah disetujui pemilik.
- [ ] Semua menu, CTA, dan link kontak berfungsi.
- [ ] Foto portofolio asli tampil tanpa tautan rusak; pemilik mengizinkan publikasinya.
- [ ] Form menolak input yang tidak valid dan menghasilkan pesan WhatsApp yang benar pada input valid.
- [ ] Nomor tujuan WhatsApp telah diuji dan disetujui pemilik.
- [ ] Alur WhatsApp diuji pada ponsel dan desktop; pengiriman tetap dilakukan oleh pelanggan.
- [ ] Tidak ada penyimpanan data atau pembayaran yang tidak direncanakan.
- [ ] Metadata SEO, sitemap, dan preview tautan telah diperiksa.
- [ ] Build production berhasil tanpa error.
- [ ] Pemilik dapat memahami cara menerima dan menindaklanjuti brief pelanggan.

## 13. Information Required From Business Owner

Sebelum development, konfirmasi informasi berikut bersama keluarga:

- [ ] Nama usaha, logo, warna merek, dan slogan (jika ada).
- [ ] Alamat/area layanan, nomor WhatsApp bisnis, dan jam operasional.
- [ ] Maklun: cakupan pekerjaan dan sistem penyediaan bahan.
- [ ] Custom jahit: menerima satuan atau hanya jumlah tertentu, serta jenis pakaian yang dilayani.
- [ ] Minimum order per layanan/produk, kapasitas produksi, dan estimasi lead time.
- [ ] Kebijakan sampel, revisi desain, DP/pelunasan, perubahan pesanan, QC, serta pengiriman/pengambilan.
- [ ] Apakah ingin menampilkan kisaran harga atau hanya berdasarkan penawaran.
- [ ] Foto produk, proses produksi, fasilitas, serta testimoni dengan izin publikasi.
- [ ] Domain, anggaran hosting, dan siapa yang akan memegang akses akun bisnis.

Jangan menetapkan harga, minimum order, kapasitas, maupun kebijakan pembayaran sebelum ada keputusan pemilik.

## 14. Post-MVP Decision

Setelah website berjalan, catat permintaan yang masuk dan kendala pemilik. Jika pembaruan portofolio terlalu sering, pertimbangkan CMS. Jika permintaan mulai sulit dikelola melalui WhatsApp, pertimbangkan dashboard lead/pesanan. Tambahkan pembayaran online hanya jika harga, proses order, dan aturan pembayaran sudah terstandardisasi.

**Prinsip pengembangan:** buat website yang membantu bisnis mendapat pelanggan terlebih dahulu; otomasi operasional menyusul sesuai kebutuhan nyata.
