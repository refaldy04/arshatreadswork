import assert from "node:assert/strict";
import { test } from "node:test";
import { buildQuotationMessage, buildWhatsAppUrl, localDateString, validateQuotation, type Quotation } from "../src/lib/whatsapp";
import { getSiteUrl, isWhatsAppNumber } from "../src/lib/config";

const valid: Quotation = { name: "Sari & Putra", organization: "", service: "Maklun konveksi", product: "Seragam", quantity: "24", material: "", targetDate: "", description: "" };

test("brief minimal valid tanpa menetapkan MOQ usaha", () => {
  assert.deepEqual(validateQuotation({ ...valid, quantity: "1" }), {});
});

test("nama, layanan, produk, dan jumlah wajib valid", () => {
  const errors = validateQuotation({ ...valid, name: "  ", service: "Layanan lain", product: "", quantity: "1.5" });
  assert.deepEqual(Object.keys(errors), ["name", "service", "product", "quantity"]);
  for (const quantity of ["0", "-1", "1e3", "Infinity", "1000001", "", "1.0"]) assert.ok(validateQuotation({ ...valid, quantity }).quantity, quantity);
});

test("validasi tanggal lokal, termasuk tanggal kalender yang tidak ada", () => {
  assert.ok(validateQuotation({ ...valid, targetDate: "2026-12-06" }, "2026-12-07").targetDate);
  assert.ok(validateQuotation({ ...valid, targetDate: "2027-02-30" }, "2026-12-07").targetDate);
  assert.ok(validateQuotation({ ...valid, targetDate: "bukan tanggal" }, "2026-12-07").targetDate);
  assert.equal(validateQuotation({ ...valid, targetDate: "2026-12-07" }, "2026-12-07").targetDate, undefined);
  assert.equal(validateQuotation({ ...valid, targetDate: "2028-02-29" }, "2026-12-07").targetDate, undefined);
  assert.equal(localDateString(new Date(2026, 11, 7, 0, 1)), "2026-12-07");
});

test("panjang input dan nilai penyedia bahan dibatasi", () => {
  assert.ok(validateQuotation({ ...valid, name: "a".repeat(101) }).name);
  assert.ok(validateQuotation({ ...valid, organization: "a".repeat(121) }).organization);
  assert.ok(validateQuotation({ ...valid, product: "a".repeat(101) }).product);
  assert.ok(validateQuotation({ ...valid, description: "a".repeat(1501) }).description);
  assert.ok(validateQuotation({ ...valid, material: "nilai asing" }).material);
});

test("pesan memuat brief lengkap dan menghilangkan field opsional kosong", () => {
  const minimal = buildQuotationMessage(valid);
  assert.ok(minimal.includes("Nama: Sari & Putra"));
  assert.ok(minimal.includes("Jumlah: 24 pcs"));
  assert.ok(!minimal.includes("Brand/Instansi:"));
  assert.ok(!minimal.includes("Target selesai:"));
  assert.ok(!minimal.includes("\n\n\n"));
  const complete = buildQuotationMessage({ ...valid, organization: "Brand A", material: "Pelanggan", targetDate: "2027-01-15", description: "Katun\nUkuran M & L" });
  assert.ok(complete.includes("Brand/Instansi: Brand A"));
  assert.ok(complete.includes("15 Januari 2027 (perlu konfirmasi)"));
  assert.ok(complete.includes("Katun\nUkuran M & L"));
});

test("URL WhatsApp meng-encode seluruh pesan dan menolak nomor tidak valid", () => {
  const message = buildQuotationMessage({ ...valid, description: "Motif #1 & warna + ukuran? 日本語" });
  const url = new URL(buildWhatsAppUrl("6281234567890", message)!);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.searchParams.get("text"), message);
  assert.equal(url.searchParams.size, 1);
  for (const number of ["", "+6281234567890", "081234567890", "62 8123456789", "123", "62812345678901234"]) {
    assert.equal(isWhatsAppNumber(number), false);
    assert.equal(buildWhatsAppUrl(number, "halo"), null);
  }
});

test("URL produksi harus HTTPS dengan origin yang valid", () => {
  assert.equal(getSiteUrl("https://arshatreadswork.com/"), "https://arshatreadswork.com");
  for (const url of [undefined, "", "http://localhost:3000", "javascript:alert(1)", "https://user:pass@example.com", "https://example.com/path", "https://example.com?q=1"]) assert.equal(getSiteUrl(url), undefined);
});
