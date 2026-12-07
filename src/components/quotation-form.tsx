"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, MessageCircle, ShieldCheck } from "lucide-react";
import { business, hasWhatsApp } from "@/data/business";
import { buildQuotationMessage, buildWhatsAppUrl, fieldLimits, localDateString, materialOptions, serviceOptions, validateQuotation, type Quotation, type QuotationErrors } from "@/lib/whatsapp";

const subscribe = () => () => {};

export function QuotationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<QuotationErrors>({});
  const [message, setMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const minDate = useSyncExternalStore(subscribe, () => localDateString(), () => "");
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const whatsappUrl = message ? buildWhatsAppUrl(business.whatsappNumber, message) : null;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(["name", "organization", "service", "product", "quantity", "material", "targetDate", "description"].map((field) => [field, String(formData.get(field) ?? "")])) as Quotation;
    const nextErrors = validateQuotation(data);
    setErrors(nextErrors);
    setCopyStatus("");
    if (Object.keys(nextErrors).length) {
      setMessage("");
      const field = formRef.current?.elements.namedItem(Object.keys(nextErrors)[0]);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    const text = buildQuotationMessage(data);
    setMessage(text);
    const url = buildWhatsAppUrl(business.whatsappNumber, text);
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => resultRef.current?.focus(), 0);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Brief berhasil disalin.");
    } catch {
      setCopyStatus("Pilih dan salin teks brief di bawah secara manual.");
    }
  }

  const accessibility = (name: keyof Quotation) => ({ "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const error = (name: keyof Quotation) => errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name]}</p>;

  return <div className="quotation-card">
    <div className="form-heading"><span className="form-icon"><MessageCircle size={23} /></span><div><h3>Ceritakan rencana Anda</h3><p>Isi brief singkat untuk memulai percakapan.</p></div></div>
    <form ref={formRef} onSubmit={submit} noValidate onChange={() => { if (message) { setMessage(""); setCopyStatus(""); } }}>
      <div className="form-grid">
        <div className="field"><label htmlFor="name">Nama Anda <span>*</span></label><input id="name" name="name" placeholder="Nama lengkap" autoComplete="name" maxLength={fieldLimits.name} required {...accessibility("name")} />{error("name")}</div>
        <div className="field"><label htmlFor="organization">Brand / instansi <small>(opsional)</small></label><input id="organization" name="organization" placeholder="Nama brand atau instansi" autoComplete="organization" maxLength={fieldLimits.organization} {...accessibility("organization")} />{error("organization")}</div>
        <div className="field full"><label htmlFor="service">Layanan yang dibutuhkan <span>*</span></label><select id="service" name="service" defaultValue="" required {...accessibility("service")}><option value="" disabled>Pilih layanan</option>{serviceOptions.map((service) => <option key={service}>{service}</option>)}</select>{error("service")}</div>
        <div className="field"><label htmlFor="product">Jenis produk <span>*</span></label><input id="product" name="product" placeholder="Tuliskan jenis pakaian" maxLength={fieldLimits.product} required {...accessibility("product")} />{error("product")}</div>
        <div className="field"><label htmlFor="quantity">Jumlah <span>*</span></label><div className="input-suffix"><input id="quantity" name="quantity" type="number" inputMode="numeric" min="1" max="1000000" step="1" placeholder="Jumlah pesanan" required {...accessibility("quantity")} /><span>pcs</span></div>{error("quantity")}</div>
        <div className="field"><label htmlFor="material">Penyedia bahan <small>(opsional)</small></label><select id="material" name="material" defaultValue="" {...accessibility("material")}><option value="">Pilih penyedia bahan</option>{materialOptions.map((material) => <option key={material}>{material}</option>)}</select>{error("material")}</div>
        <div className="field"><label htmlFor="targetDate">Target selesai <small>(opsional)</small></label><input id="targetDate" name="targetDate" type="date" min={minDate} aria-describedby={errors.targetDate ? "targetDate-error date-hint" : "date-hint"} aria-invalid={Boolean(errors.targetDate)} />{error("targetDate")}<small id="date-hint" className="field-hint">Jadwal perlu dikonfirmasi bersama.</small></div>
        <div className="field full"><label htmlFor="description">Detail pesanan <small>(opsional)</small></label><textarea id="description" name="description" rows={4} maxLength={fieldLimits.description} placeholder="Ceritakan bahan, desain, ukuran, finishing, atau kebutuhan khusus Anda…" {...accessibility("description")} />{error("description")}<small className="field-hint">Maks. 1.500 karakter. Foto desain bisa dikirim melalui WhatsApp.</small></div>
      </div>
      {Object.keys(errors).length > 0 && <p role="alert" className="form-error-summary">Periksa kembali kolom yang ditandai sebelum melanjutkan.</p>}
      {!hasWhatsApp && <p className="configuration-note">Kontak WhatsApp sedang disiapkan. Anda tetap bisa menyusun dan menyalin brief pesanan.</p>}
      <button type="submit" disabled={!ready} className="button form-submit">{hasWhatsApp ? <MessageCircle size={19} /> : <Copy size={18} />}{hasWhatsApp ? "Lanjut ke WhatsApp" : "Siapkan brief pesanan"}<ArrowUpRight size={18} /></button>
      <noscript><p className="configuration-note">Aktifkan JavaScript untuk menyusun brief. Isian tidak akan dikirim dari halaman ini.</p></noscript>
      <p className="form-privacy"><ShieldCheck size={15} /><span>Brief tidak disimpan di website. {hasWhatsApp ? "Anda yang mengirim pesan di WhatsApp. " : ""}<Link href="/privasi">Lihat kebijakan privasi</Link>.</span></p>
    </form>
    {message && <div className="brief-result" ref={resultRef} tabIndex={-1} aria-label="Brief pesanan siap"><h4><Check size={18} />Brief Anda siap</h4><p>{hasWhatsApp ? "WhatsApp dibuka di tab baru. Periksa pesan lalu tekan Kirim untuk menghubungi kami." : "Salin brief ini dan simpan untuk konsultasi berikutnya."}</p><textarea className="brief-text" aria-label="Teks brief pesanan" value={message} readOnly rows={10} /><div className="brief-actions"><button type="button" className="text-link" onClick={copyMessage}><Copy size={15} />Salin brief</button>{whatsappUrl && <a className="text-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Buka WhatsApp<ArrowUpRight size={15} /></a>}</div><p role="status" className="copy-status">{copyStatus}</p></div>}
  </div>;
}
