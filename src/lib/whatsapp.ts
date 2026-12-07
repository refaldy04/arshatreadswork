import { isWhatsAppNumber } from "./config";

export const serviceOptions = ["Maklun konveksi", "Custom jahit"] as const;
export const materialOptions = ["Pelanggan", "Konveksi", "Perlu konsultasi"] as const;

export type Quotation = {
  name: string;
  organization: string;
  service: string;
  product: string;
  quantity: string;
  material: string;
  targetDate: string;
  description: string;
};

export type QuotationErrors = Partial<Record<keyof Quotation, string>>;
export const fieldLimits = { name: 100, organization: 120, product: 100, description: 1500 } as const;

export function localDateString(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function validateQuotation(data: Quotation, today = localDateString()): QuotationErrors {
  const errors: QuotationErrors = {};
  if (!data.name.trim()) errors.name = "Isi nama Anda terlebih dahulu.";
  if (!serviceOptions.some((service) => service === data.service)) errors.service = "Pilih layanan yang Anda butuhkan.";
  if (!data.product.trim()) errors.product = "Tuliskan jenis produk yang ingin dibuat.";
  if (!/^[1-9]\d*$/.test(data.quantity) || Number(data.quantity) > 1000000) errors.quantity = "Masukkan jumlah bulat antara 1 dan 1.000.000 pcs.";
  for (const [field, max] of Object.entries(fieldLimits)) {
    if (data[field as keyof Quotation].length > max) errors[field as keyof Quotation] = `Maksimal ${max} karakter.`;
  }
  if (data.material && !materialOptions.some((material) => material === data.material)) errors.material = "Pilih opsi penyedia bahan yang tersedia.";
  if (data.targetDate) {
    const date = new Date(`${data.targetDate}T12:00:00`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.targetDate) || Number.isNaN(date.getTime()) || localDateString(date) !== data.targetDate) errors.targetDate = "Pilih tanggal yang valid.";
    else if (data.targetDate < today) errors.targetDate = "Target selesai tidak boleh di masa lalu.";
  }
  return errors;
}

const singleLine = (value: string) => value.trim().replace(/\s+/g, " ");

export function buildQuotationMessage(data: Quotation): string {
  const date = data.targetDate ? new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${data.targetDate}T12:00:00`)) : "";
  const lines = [
    "Halo arshatreadswork, saya ingin konsultasi dan meminta penawaran jasa konveksi.",
    "",
    `Nama: ${singleLine(data.name)}`,
    ...(data.organization.trim() ? [`Brand/Instansi: ${singleLine(data.organization)}`] : []),
    `Layanan: ${data.service}`,
    `Jenis produk: ${singleLine(data.product)}`,
    `Jumlah: ${Number(data.quantity)} pcs`,
    ...(data.material ? [`Penyedia bahan: ${data.material}`] : []),
    ...(date ? [`Target selesai: ${date} (perlu konfirmasi)`] : []),
    ...(data.description.trim() ? [`Detail pesanan: ${data.description.trim()}`] : []),
    "",
    "Mohon informasi estimasi biaya, minimum order, dan waktu pengerjaan. Terima kasih.",
  ];
  return lines.join("\n");
}

export function buildWhatsAppUrl(number: string, message: string): string | null {
  if (!isWhatsAppNumber(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
