import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ClipboardList, Layers2, MessageCircle, PackageCheck, Scissors, Sparkles, Spool, Ruler } from "lucide-react";
import { QuotationForm } from "@/components/quotation-form";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { business, hasWhatsApp } from "@/data/business";
import { services } from "@/data/services";
import { portfolio, referenceImages } from "@/data/portfolio";
import { faqs } from "@/data/faq";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const steps = [
  { title: "Ceritakan kebutuhan", description: "Bagikan ide, jenis produk, jumlah, dan target pengerjaan Anda.", icon: MessageCircle },
  { title: "Diskusikan detail", description: "Bahas bahan, ukuran, cakupan pekerjaan, dan penawaran bersama.", icon: ClipboardList },
  { title: "Sepakati & kerjakan", description: "Produksi dimulai setelah spesifikasi, biaya, dan jadwal disepakati.", icon: Scissors },
  { title: "Hasil siap diserahkan", description: "Pemeriksaan hasil dan penyerahan mengikuti kesepakatan pesanan.", icon: PackageCheck },
];

export default function Home() {
  const consultUrl = buildWhatsAppUrl(business.whatsappNumber, "Halo arshatreadswork, saya ingin konsultasi tentang maklun atau custom jahit.");
  return <main id="main">
    <section id="home" className="hero container">
      <div className="hero-copy"><div className="eyebrow"><span className="little-line" />DIBUAT DENGAN PERHATIAN</div>
        <h1>Dari ide,<br />jadi <span className="hero-emphasis">nyata.<svg viewBox="0 0 280 18" fill="none" aria-hidden="true"><path d="M3 12C58 1 150-1 275 9M48 16c65-7 139-8 205-3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg></span></h1>
        <p>Partner maklun dan custom jahit untuk mewujudkan rencana Anda. Mari mulai dari satu percakapan, lalu susun setiap detailnya bersama.</p>
        <div className="hero-actions"><a className="button" href="#penawaran">Minta penawaran<ArrowUpRight size={19} /></a><a className="text-link" href="#portfolio">Lihat galeri<ArrowRight size={17} /></a></div>
        <div className="hero-note"><span className="note-icon"><Spool size={22} strokeWidth={1.4} /></span><span>Setiap kebutuhan punya cerita.<br /><strong>Kami mulai dengan mendengarkan.</strong></span></div>
      </div>
      <div className="hero-visual"><div className="photo-corner" /><div className="hero-photo"><Image src={referenceImages.hero.src} alt={referenceImages.hero.alt} fill sizes="(max-width: 700px) 100vw, 50vw" preload className="hero-image" /><div className="hero-photo-shade" /><span className="photo-label">FOTO REFERENSI</span><div className="image-caption"><span>THE ART OF MAKING</span><p>Dimulai dari benang.<br />Dikerjakan dengan hati.</p></div></div>
        <div className="craft-badge"><Scissors size={23} strokeWidth={1.3} /><span>IDE ANDA<br /><strong>DETAIL KAMI</strong></span><Sparkles size={14} /></div><span className="vertical-caption">ARSHATREADSWORK — MAKLUN & CUSTOM JAHIT</span>
      </div>
      <a href="#layanan" className="hero-scroll"><ArrowDown size={15} />KENALI LAYANAN KAMI</a>
    </section>

    <div className="values-strip"><div className="container values-inner"><span><Layers2 />Maklun konveksi</span><i /><span><Scissors />Custom jahit</span><i /><span><Ruler />Detail sesuai kebutuhan</span><i /><span><MessageCircle />Mulai dari konsultasi</span></div></div>

    <section id="layanan" className="section container services-section"><div className="section-intro"><div><span className="eyebrow">01 / LAYANAN KAMI</span><h2>Anda punya rencana.<br />Mari kita <em>wujudkan.</em></h2></div><p>Dari kebutuhan usaha hingga pakaian personal, temukan titik awal yang sesuai dengan rencana Anda.</p></div>
      <div className="services-grid">{services.map((service) => <article key={service.number} className="service-card"><div className="service-top"><span className="service-icon">{service.icon === "layers" ? <Layers2 size={29} strokeWidth={1.3} /> : <Scissors size={29} strokeWidth={1.3} />}</span><span className="service-number">/{service.number}</span></div><span className="eyebrow">{service.label}</span><h3>{service.title}</h3><p>{service.description}</p><ul>{service.details.map((detail) => <li key={detail}><Check size={15} />{detail}</li>)}</ul><a className="text-link" href="#penawaran">{service.cta}<ArrowUpRight size={19} /></a></article>)}</div>
    </section>

    <section id="portfolio" className="section gallery-section"><div className="container"><div className="section-intro"><div><span className="eyebrow">02 / GALERI</span><h2>Ada cerita di<br />setiap <em>jahitan.</em></h2></div><div className="gallery-intro"><p>Lihat lebih dekat dunia di balik selembar pakaian: tangan yang bekerja, kain, dan detail kecilnya.</p>{portfolio.length === 0 && <span className="reference-chip">INSPIRASI VISUAL · FOTO REFERENSI</span>}</div></div>
      {portfolio.length > 0 ? <PortfolioGallery items={portfolio} /> : <><div className="reference-grid"><figure className="reference-large"><div className="gallery-photo"><Image src={referenceImages.detail.src} alt={referenceImages.detail.alt} fill sizes="(max-width: 700px) 100vw, 60vw" /></div><figcaption><div><span>01 / SEBUAH PROSES</span><h3>Perhatian pada setiap detail.</h3></div><ArrowUpRight size={23} /></figcaption></figure><figure><div className="gallery-photo"><Image src={referenceImages.studio.src} alt={referenceImages.studio.alt} fill sizes="(max-width: 700px) 100vw, 40vw" /></div><figcaption><div><span>02 / DI BALIK JAHITAN</span><h3>Ruang untuk mewujudkan ide.</h3></div><ArrowUpRight size={23} /></figcaption></figure></div><p className="gallery-disclaimer">Foto di atas adalah referensi suasana menjahit, bukan dokumentasi hasil produksi arshatreadswork. Portofolio asli akan ditambahkan setelah tersedia.</p></>}
    </div></section>

    <section id="proses" className="section container process-section"><div className="section-intro"><div><span className="eyebrow">03 / CARA PEMESANAN</span><h2>Langkah sederhana,<br />arah yang <em>jelas.</em></h2></div><p>Setiap pesanan dimulai dengan saling memahami. Berikut alur dari ide hingga penyerahan hasil.</p></div><div className="process-grid">{steps.map((step, index) => <article key={step.title} className="process-step"><div className="step-top"><span className="step-number">0{index + 1}</span><step.icon size={24} strokeWidth={1.3} /></div><h3>{step.title}</h3><p>{step.description}</p></article>)}</div><div className="process-note"><span className="status-dot" />Belum punya detail lengkap? Tidak apa-apa. Kita bisa mulai dengan konsultasi.</div></section>

    <section id="tentang" className="about-section"><div className="container about-inner"><div className="about-mark" aria-hidden="true"><svg viewBox="0 0 240 260" fill="none"><path d="M62 194 139 49c12-22 38-9 26 13L87 207c-13 24-39 11-25-13Z" stroke="currentColor" strokeWidth="2"/><path d="m136 69 17-31M73 219c68 46 135-10 114-65-14-38-60-37-79-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="120" cy="130" r="112" stroke="currentColor" strokeOpacity=".24" strokeDasharray="3 6"/></svg><span>DIBUAT DENGAN HATI</span></div><div className="about-copy"><span className="eyebrow">04 / TENTANG ARSHATREADSWORK</span><h2>Usaha keluarga.<br />Perhatian yang <em>personal.</em></h2><p>Kami adalah usaha konveksi keluarga yang menyediakan jasa maklun dan custom jahit. Bagi kami, memahami kebutuhan Anda adalah langkah pertama sebelum mulai mengerjakan.</p><p>Setiap pesanan dibahas bersama: mulai dari desain, bahan, dan jumlah hingga biaya serta waktu pengerjaan. Supaya kita memulai dengan pemahaman yang sama.</p><a href="#penawaran" className="text-link">Mari saling kenal<ArrowUpRight size={18} /></a></div></div></section>

    <section id="faq" className="section container faq-section"><div className="faq-intro"><span className="eyebrow">05 / TANYA JAWAB</span><h2>Sebelum<br />kita <em>mulai.</em></h2><p>Ada yang masih ingin ditanyakan?<br />Mari diskusikan kebutuhan Anda.</p><a href={consultUrl ?? "#penawaran"} className="text-link" target={hasWhatsApp ? "_blank" : undefined} rel={hasWhatsApp ? "noopener noreferrer" : undefined}>Konsultasi langsung<ArrowUpRight size={18} /></a></div><div className="faq-list">{faqs.map((faq, index) => <details name="faq" key={faq.question}><summary><span className="faq-number">0{index + 1}</span><span>{faq.question}</span><span className="faq-plus" aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div></section>

    <section id="penawaran" className="quotation-section"><div className="container quotation-inner"><div className="quotation-copy"><span className="eyebrow">06 / MULAI CERITA ANDA</span><h2>Rencana besar<br />dimulai dari<br /><em>percakapan kecil.</em></h2><p>Sudah punya ide atau masih mencari arah? Ceritakan kebutuhan Anda, lalu kita bahas kemungkinan pengerjaannya bersama.</p><div className="quotation-points"><span><Check size={17} />Penawaran sesuai detail pesanan</span><span><Check size={17} />Belum merupakan konfirmasi pemesanan</span><span><Check size={17} />Desain bisa dibagikan saat konsultasi</span></div>{consultUrl && <div className="direct-contact"><span>Lebih nyaman ngobrol langsung?</span><a href={consultUrl} target="_blank" rel="noopener noreferrer" className="text-link"><MessageCircle size={17} />Konsultasi via WhatsApp<ArrowUpRight size={17} /></a></div>}<div className="quotation-decoration" aria-hidden="true"><Spool size={100} strokeWidth={0.65} /><span>LET’S MAKE<br />SOMETHING<br /><em>meaningful.</em></span></div></div><QuotationForm /></div></section>
    {hasWhatsApp && consultUrl && <a href={consultUrl} target="_blank" rel="noopener noreferrer" className="floating-contact" aria-label="Konsultasi melalui WhatsApp"><MessageCircle size={23} /><span>Konsultasi</span></a>}
  </main>;
}
