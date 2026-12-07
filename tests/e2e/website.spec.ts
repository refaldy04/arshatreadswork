import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("halaman responsif, aset, navigasi, FAQ dan privasi", async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dari ide,jadi nyata.");
  await expect(page.getByRole("button", { name: /Siapkan brief|Lanjut ke WhatsApp/ })).toBeEnabled();
  await page.locator("img").evaluateAll(async (images) => {
    await Promise.all(images.map((element) => { const image = element as HTMLImageElement; image.loading = "eager"; return image.decode(); }));
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `overflow at ${width}px`).toBe(true);
  }
  await page.setViewportSize(testInfo.project.name === "mobile" ? { width: 390, height: 844 } : { width: 1440, height: 1000 });
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Buka menu" }).click();
    await page.getByRole("navigation", { name: "Navigasi seluler" }).getByRole("link", { name: "Layanan" }).click();
    await expect(page.getByRole("button", { name: "Buka menu" })).toHaveAttribute("aria-expanded", "false");
  }
  await page.getByText("Berapa minimum pemesanannya?", { exact: true }).click();
  await expect(page.getByText(/Minimum pesanan bergantung/)).toBeVisible();
  await page.getByText("Bagaimana cara mengetahui biaya produksi?", { exact: true }).click();
  await expect(page.getByText(/Minimum pesanan bergantung/)).toBeHidden();
  await expect(page.getByText(/Biaya dihitung berdasarkan/)).toBeVisible();
  const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(accessibility.violations).toEqual([]);
  await page.evaluate(async () => { await document.fonts.ready; window.scrollTo(0, 0); });
  await page.locator("img").evaluateAll(async (images) => {
    await Promise.all(images.map((element) => (element as HTMLImageElement).decode()));
  });
  await page.screenshot({ path: `test-results/${testInfo.project.name}-preview.png`, scale: "css" });
  await page.screenshot({ path: `test-results/${testInfo.project.name}-home.png`, fullPage: true });
  await page.getByRole("link", { name: "Kebijakan privasi", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kebijakan privasi");
  expect(errors).toEqual([]);
});

test("validasi dan brief tetap lokal sampai pengguna membuka WhatsApp", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#penawaran");
  await page.getByRole("button", { name: /Siapkan brief|Lanjut ke WhatsApp/ }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Periksa kembali kolom" })).toBeVisible();
  await expect(page.locator("#name")).toBeFocused();
  await page.getByLabel("Nama Anda").fill("Sari & Putra");
  await page.getByLabel("Layanan yang dibutuhkan").selectOption("Maklun konveksi");
  await page.getByLabel("Jenis produk").fill("Seragam");
  await page.getByLabel("Jumlah", { exact: false }).fill("1.5");
  await page.getByRole("button", { name: /Siapkan brief|Lanjut ke WhatsApp/ }).click();
  await expect(page.getByText("Masukkan jumlah bulat antara 1 dan 1.000.000 pcs.")).toBeVisible();
  await page.getByLabel("Jumlah", { exact: false }).fill("24");
  await page.getByLabel("Detail pesanan").fill("Motif #1 & ukuran M + L");
  const requests: string[] = [];
  page.on("request", (request) => { if (request.url().includes("Sari") || request.method() === "POST") requests.push(request.url()); });
  await page.getByRole("button", { name: /Siapkan brief|Lanjut ke WhatsApp/ }).click();
  await expect(page.getByLabel("Teks brief pesanan")).toHaveValue(/Nama: Sari & Putra/);
  await expect(page.getByLabel("Teks brief pesanan")).toHaveValue(/Jumlah: 24 pcs/);
  await page.getByRole("button", { name: "Salin brief", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Brief berhasil disalin.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Motif #1 & ukuran M + L");
  expect(requests).toEqual([]);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  expect(await context.cookies()).toEqual([]);
});

test("tanpa JavaScript form tidak mengirim brief ke server", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("button", { name: /Siapkan brief|Lanjut ke WhatsApp/ })).toBeDisabled();
  await expect(page.locator("noscript .configuration-note")).toBeVisible();
  await context.close();
});
